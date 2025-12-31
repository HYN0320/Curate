package com.curate.service;

import com.curate.exception.CustomAiException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;

import java.util.Map;
import java.util.function.Consumer;

@Slf4j
@Component
@RequiredArgsConstructor
public class DeepSeekClient {

    @Value("${ai.deepseek.api-key}")
    private String apiKey;

    @Value("${ai.deepseek.model}")
    private String modelName;

    private final ObjectMapper mapper;

    // WebClient는 재사용해야 속도 ↑
    private WebClient client;

    // 생성자에서 WebClient 초기화
    @Value("${ai.deepseek.url}")
    public void setApiUrl(String url) {
        this.client = WebClient.builder()
                .baseUrl(url.replace("/chat/completions", "")) // 자동 Base 추출
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    /**
     * ⚡ 빠른 비스트리밍 요청 (1~2초)
     */
    public String request(String prompt) {
        try {
            var body = Map.of(
                    "model", modelName,
                    "messages", new Object[] {
                            Map.of("role", "user", "content", prompt)
                    },
                    "temperature", 0.0
            );

            String json = client.post()
                    .uri("/chat/completions")
                    .bodyValue(body)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block(); // 🔥 block: 여전히 빠름

            return extractContent(json);

        } catch (Exception e) {
            throw new CustomAiException("DeepSeek 요청 실패: " + e.getMessage(), 500);
        }
    }

    /**
     * 🚀 Streaming: 응답 시작 0.3~0.7초
     */
    public void stream(String prompt, Consumer<String> onChunk) {

        var body = Map.of(
                "model", modelName,
                "stream", true,
                "messages", new Object[]{
                        Map.of("role", "user", "content", prompt)
                }
        );

        client.post()
                .uri("/chat/completions")
                .bodyValue(body)
                .retrieve()
                .bodyToFlux(String.class)
                .flatMap(this::parseStreamChunk)
                .subscribe(
                        onChunk,
                        err -> log.error("Streaming Error: {}", err.getMessage())
                );
    }

    private String extractContent(String json) {
        try {
            JsonNode root = mapper.readTree(json);
            return root.path("choices").get(0)
                    .path("message")
                    .path("content")
                    .asText();
        } catch (Exception e) {
            return json;
        }
    }

    /**
     * 🔥 DeepSeek streaming = "data: {json}"
     * → delta.content만 빠르게 추출
     */
    private Flux<String> parseStreamChunk(String raw) {

        if (!raw.startsWith("data: ")) return Flux.empty();

        String data = raw.substring(6).trim();
        if ("[DONE]".equals(data)) return Flux.empty();

        try {
            JsonNode root = mapper.readTree(data);
            String delta = root.path("choices").get(0)
                    .path("delta")
                    .path("content")
                    .asText();

            return (delta == null || delta.isEmpty())
                    ? Flux.empty()
                    : Flux.just(delta);

        } catch (Exception ignored) {
            return Flux.empty();
        }
    }
}
