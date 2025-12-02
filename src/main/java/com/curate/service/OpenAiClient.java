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
                sleep(1200); // 1.2초 후 재시도

            } catch (Exception e) {
                if (i == maxRetry)
                    throw new CustomAiException("AI 응답 오류: " + e.getMessage(), 500);

                sleep(600); // 일반 오류는 0.6초 후 재시도
            }
        }

        throw new CustomAiException("AI 요청 실패 (재시도 모두 실패)", 500);
    }

    private void sleep(long ms) {
        try { Thread.sleep(ms); } catch (Exception ignored) {}
    }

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
                .bodyToFlux(String.class)
                .doOnNext(rawChunk -> {
                    try {
                        String content = extractDeltaContent(rawChunk);
                        if (content != null && !content.isEmpty()) {
                            onChunk.accept(content); // "안녕", "하세요", "!"
                        }
                    } catch (Exception e) {
                        log.warn("청크 파싱 실패: {}", rawChunk);
                    }
                })
                .doOnError(err -> log.error("SSE 오류: {}", err.getMessage()))
                .subscribe();
    }

    private String extractDeltaContent(String jsonChunk) {
        try {
            if (jsonChunk.startsWith("data: [DONE]")) {
                return "[DONE]";
            }

            JsonNode root = mapper.readTree(jsonChunk);
            JsonNode delta = root.path("choices").get(0).path("delta");
            return delta.path("content").asText();
        } catch (Exception e) {
            return null;
        }
    }
    private String extractContent(String json) {
        try {
            JsonNode root = mapper.readTree(json);
            return root.path("choices").get(0).path("message").path("content").asText();
        } catch (Exception e) {
            return json;
        }
    }
}