package com.curate.service;

import com.curate.dto.card.ResearchResult;
import com.curate.dto.card.SummaryResult;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.List;
@Service
@RequiredArgsConstructor
public class AiService {

    private final DeepSeekClient deepSeekClient;   // 🔥 DeepSeek 사용
    private final ObjectMapper mapper = new ObjectMapper();

    private String cleanJson(String response) {
        if (response == null) return "";
        return response
                .replace("```json", "")
                .replace("```", "")
                .trim();
    }

    // ============================================
    // 1) TEXT / URL / PDF → DeepSeek 요약
    // ============================================
    public SummaryResult fullSummary(String text) {

        String prompt = """
                절대로 ```json 또는 ``` 코드블록을 사용하지 말고,
                오직 순수 JSON만 반환하세요.

                아래 텍스트를 기반으로 '상세 분석 요약'을 작성하세요.

                {
                  "summary": "500~1500자 분량의 상세 요약 (여러 문단 가능)",
                  "keywords": ["핵심 키워드1", "핵심 키워드2", "핵심 키워드3"],
                  "title": "내용을 잘 대표하는 한 줄 제목"
                }

                텍스트:
                """ + text;

        // 🔥 DeepSeek으로 요약 실행
        String response = cleanJson(deepSeekClient.request(prompt));

        try {
            JsonNode node = mapper.readTree(response);

            return SummaryResult.builder()
                    .summary(node.get("summary").asText())
                    .keywords(
                            mapper.convertValue(node.get("keywords"), new TypeReference<List<String>>() {})
                    )
                    .title(node.get("title").asText())
                    .build();

        } catch (Exception e) {
            throw new RuntimeException("AI 응답 파싱 실패: " + response);
        }
    }

    // ============================================
    // 2) 자동 리서치 → DeepSeek
    // ============================================
    public ResearchResult fullResearch(String topic) {

        String prompt = """
                절대로 ```json 또는 ``` 코드블록을 사용하지 말고,
                순수 JSON만 반환하세요.

                {
                  "raw": "500~1500 단어 이상의 자세한 리서치 본문",
                  "summary": "핵심 요약 (여러 문단)",
                  "keywords": ["핵심 키워드1", "핵심 키워드2"],
                  "title": "리서치 제목"
                }

                주제:
                """ + topic;

        // 🔥 DeepSeek으로 리서치 실행
        String response = cleanJson(deepSeekClient.request(prompt));

        try {
            JsonNode node = mapper.readTree(response);

            return ResearchResult.builder()
                    .raw(node.get("raw").asText())
                    .summary(node.get("summary").asText())
                    .keywords(
                            mapper.convertValue(node.get("keywords"), new TypeReference<List<String>>() {})
                    )
                    .title(node.get("title").asText())
                    .build();

        } catch (Exception e) {
            throw new RuntimeException("AI 응답 파싱 실패: " + response);
        }
    }

    // ============================================
    // 3) Streaming 요약 → DeepSeek Streaming
    // ============================================
    public void streamSummary(String text, SseEmitter emitter) {

        String prompt = "다음 텍스트를 실시간으로 요약해줘:\n" + text;

        deepSeekClient.stream(
                prompt,
                chunk -> {
                    try {
                        emitter.send(chunk);
                    } catch (IOException e) {
                        emitter.completeWithError(e);
                    }
                }
        );

        emitter.onTimeout(emitter::complete);
        emitter.onCompletion(() -> {});
    }
}
