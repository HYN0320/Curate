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

    private final OpenAiClient openAiClient;
    private final ObjectMapper mapper = new ObjectMapper();

    // ============================================
    // 공통: 응답 전처리 (```json 코드블록 제거)
    // ============================================
    private String cleanJson(String response) {
        if (response == null) return "";
        return response
                .replace("```json", "")
                .replace("```", "")
                .trim();
    }

    // ============================================
    // 1) TEXT / URL / PDF 공통: "길고 자세한 요약"
    // ============================================
    public SummaryResult fullSummary(String text) {

        String prompt = """
                절대로 ```json 또는 ``` 코드블록을 사용하지 말고,
                오직 순수 JSON만 반환하세요.

                아래 텍스트를 기반으로 '상세 분석 요약'을 작성하세요.

                요약은 단순 한 줄 요약이 아니라,
                - 핵심 흐름
                - 중요한 디테일
                - 맥락과 배경
                - 시사점 / 인사이트
                를 포함하는 여러 문단의 분석이어야 합니다.

                반드시 아래 JSON 형식으로만 응답하세요.

                {
                  "summary": "500~1500자 분량의 상세 요약 (여러 문단 가능)",
                  "keywords": ["핵심 키워드1", "핵심 키워드2", "핵심 키워드3"],
                  "title": "내용을 잘 대표하는 한 줄 제목"
                }

                요구사항:
                - summary는 최소 3문단 이상 작성
                - 문단 사이에는 줄바꿈을 넣어 가독성을 높일 것
                - 필요하다면 bullet 형식으로 핵심 포인트를 나열해도 좋음
                - 인사말, meta 설명(예: '다음은 요약입니다') 금지
                - 한국어로 자연스럽게 작성

                텍스트:
                """ + text;

        String response = cleanJson(openAiClient.request(prompt));

        try {
            JsonNode node = mapper.readTree(response);

            return SummaryResult.builder()
                    .summary(node.get("summary").asText())
                    .keywords(
                            mapper.convertValue(
                                    node.get("keywords"),
                                    new TypeReference<List<String>>() {}
                            )
                    )
                    .title(node.get("title").asText())
                    .build();

        } catch (Exception e) {
            throw new RuntimeException("AI 응답 파싱 실패: " + response);
        }
    }

    // ============================================
    // 2) 자동 리서치 (이미 길게 작성하는 버전)
    // ============================================
    public ResearchResult fullResearch(String topic) {

        String prompt = """
                절대로 ```json 또는 ``` 코드블록을 사용하지 말고,
                순수 JSON만 반환하세요.

                해당 주제에 대해 최신 정보 기반 심층 분석을 수행하고
                아래 JSON 형식으로 반환하세요.

                {
                  "raw": "500~1500 단어 이상의 자세한 리서치 본문",
                  "summary": "핵심 요약 (여러 문단)",
                  "keywords": ["핵심 키워드1", "핵심 키워드2"],
                  "title": "리서치 제목"
                }

                요구사항:
                - raw는 매우 상세하고 구조화된 분석으로 작성
                - 전망/예측/리스크/시장구도 포함
                - 뉴스/지표/트렌드를 자연스럽게 참고한 문체
                - 모호한 한줄 요약 금지
                - 한국어로 작성

                주제:
                """ + topic;

        String response = cleanJson(openAiClient.request(prompt));

        try {
            JsonNode node = mapper.readTree(response);

            return ResearchResult.builder()
                    .raw(node.get("raw").asText())
                    .summary(node.get("summary").asText())
                    .keywords(
                            mapper.convertValue(
                                    node.get("keywords"),
                                    new TypeReference<List<String>>() {}
                            )
                    )
                    .title(node.get("title").asText())
                    .build();

        } catch (Exception e) {
            throw new RuntimeException("AI 응답 파싱 실패: " + response);
        }
    }

    // ============================================
    // 3) Streaming Summary (SSE)
    // ============================================
    public void streamSummary(String text, SseEmitter emitter) {

        String prompt = "다음 텍스트를 실시간으로 요약해줘:\n" + text;

        openAiClient.stream(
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