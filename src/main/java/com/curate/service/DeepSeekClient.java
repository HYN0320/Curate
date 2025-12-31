package com.curate.service;

import com.curate.exception.CustomAiException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import reactor.util.retry.Retry;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.Semaphore;
import java.util.function.Consumer;

@Slf4j
@Component
@RequiredArgsConstructor
public class OpenAiClient {

    private final String API_KEY = System.getenv("OPENAI_API_KEY");
    private final ObjectMapper mapper;

    private final Semaphore limiter = new Semaphore(1);
    private final RestTemplate rest = new RestTemplate();

    public String request(String prompt) {
        try {
            limiter.acquire();
            limiter.release();
            return executeRequest(prompt);
        } catch (InterruptedException e) {
            throw new CustomAiException("AI 요청 제한에 걸렸습니다. 잠시 후 시도해주세요.", 429);
        }
    }

    private String executeRequest(String prompt) {

        String url = "https://api.openai.com/v1/chat/completions";

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(API_KEY);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = Map.of(
                "model", "gpt-4o-mini",
                "messages", new Object[]{
                        Map.of("role", "user", "content", prompt)
                },
                "temperature", 0.2,
                "max_tokens", 4096
        );

        int maxRetry = 2;

        for (int i = 0; i <= maxRetry; i++) {
            try {
                ResponseEntity<String> response = rest.exchange(
                        url,
                        HttpMethod.POST,
                        new HttpEntity<>(body, headers),
                        String.class
                );

                return extractContent(response.getBody());

            } catch (HttpClientErrorException.TooManyRequests e) {
                log.warn("429 발생 → 재시도 {} / {}", i, maxRetry);
                sleep(1200);

            } catch (Exception e) {
                if (i == maxRetry)
                    throw new CustomAiException("AI 응답 오류: " + e.getMessage(), 500);

                sleep(600);
            }
        }

        throw new CustomAiException("AI 요청 실패 (재시도 모두 실패)", 500);
    }

    private void sleep(long ms) {
        try { Thread.sleep(ms); } catch (Exception ignored) {}
    }

    /**
     * 🔥 SSE 스트리밍 — 완전히 새로 작성한 정상작동 버전
     */
    public void stream(String prompt, Consumer<String> onChunk) {

        WebClient client = WebClient.builder()
                .baseUrl("https://api.openai.com")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + API_KEY)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, "application/json")
                .build();

        client.post()
                .uri("/v1/chat/completions")
                .bodyValue(Map.of(
                        "model", "gpt-4o-mini",
                        "stream", true,
                        "messages", new Object[]{
                                Map.of("role", "user", "content", prompt)
                        }
                ))
                .retrieve()
                .onStatus(HttpStatusCode::isError, response ->
                        response.bodyToMono(String.class).flatMap(body -> {
                            if (response.statusCode().value() == 429) {
                                log.warn("OpenAI 429 Too Many Requests 발생 (스트리밍)");
                                onChunk.accept("[ERROR] 잠시 후 다시 시도해주세요.");
                            } else {
                                log.error("OpenAI 스트리밍 오류: {} {}", response.statusCode(), body);
                                onChunk.accept("[ERROR] AI 서비스 오류가 발생했습니다.");
                            }
                            return Mono.empty();
                        })
                )
                .bodyToFlux(String.class)
                .doOnNext(raw -> {
                    try {
                        // 여러 줄 들어오는 경우 처리
                        for (String line : raw.split("\n")) {
                            if (!line.startsWith("data: ")) continue;

                            String json = line.substring(6);

                            if (json.equals("[DONE]")) {
                                onChunk.accept("[DONE]");
                                continue;
                            }

                            JsonNode root = mapper.readTree(json);
                            JsonNode delta = root.path("choices").get(0).path("delta");
                            String content = delta.path("content").asText(null);

                            if (content != null) {
                                onChunk.accept(content);
                            }
                        }
                    } catch (Exception e) {
                        log.warn("SSE 청크 파싱 실패: {}", raw);
                    }
                })
                .doOnError(err -> {
                    log.error("SSE 오류: {}", err.getMessage());
                    onChunk.accept("[ERROR] 연결이 끊어졌습니다.");
                })
                // timeout / retry 기존 유지
                .timeout(Duration.ofMinutes(2))
                .retryWhen(Retry.backoff(3, Duration.ofSeconds(2))
                        .filter(ex -> ex instanceof org.springframework.web.reactive.function.client.WebClientResponseException.TooManyRequests)
                        .doBeforeRetry(signal -> {
                            log.warn("429 재시도 {}회차", signal.totalRetries() + 1);
                            onChunk.accept("[RETRY] 다시 시도 중...");
                        }))
                .subscribe();
    }

    /**
     * 구식 extractDeltaContent() 삭제됨
     */

    private String extractContent(String json) {
        try {
            JsonNode root = mapper.readTree(json);

            JsonNode contentArray = root.path("output").get(0).path("content");

            StringBuilder sb = new StringBuilder();

            if (contentArray.isArray()) {
                for (JsonNode node : contentArray) {
                    if (node.has("text")) {
                        sb.append(node.get("text").asText());
                    }
                }
            }

            return sb.toString();

        } catch (Exception e) {
            log.error("extractContent error", e);
            return json;
        }
    }
}
