package com.curate.service;

import com.curate.domain.card.SummaryCard;
import com.curate.dto.chat.ChatRequest;
import com.curate.dto.chat.ChatResponse;
import com.curate.repository.SummaryCardRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Slf4j
@Service
@RequiredArgsConstructor
public class AiChatService {

    private final OpenAiClient openAiClient;
    private final SummaryCardRepository cardRepository;

    /**
     * 🔵 기존 non-streaming 방식 (유지)
     */
    public ChatResponse chatAboutCard(ChatRequest req) {
        SummaryCard card = cardRepository.findById(req.getCardId())
                .orElseThrow(() -> new RuntimeException("카드 없음"));

        String fullPrompt =
                "당신은 요약 분석 전문 AI입니다.\n" +
                        "카드 정보:\n" +
                        "제목: " + card.getTitle() + "\n" +
                        "키워드: " + String.join(", ", card.getKeywords()) + "\n" +
                        "요약: " + card.getSummary() + "\n" +
                        "원문 일부: " + safeText(card.getOriginalText()) + "\n" +
                        "\n사용자 질문: " + req.getUserMessage();

        String answer = openAiClient.request(fullPrompt);

        return ChatResponse.builder()
                .answer(answer)
                .build();
    }

    private String safeText(String text) {
        if (text == null) return "(원문 없음)";
        return text.length() > 1000 ? text.substring(0, 1000) : text;
    }

    /**
     * 🔥 SSE Streaming Chat
     */
    public void streamChat(Long cardId, String prompt, SseEmitter emitter) {
        // 프론트에서 이미 카드 정보 포함 → 여기선 추가 안 함
        String fullPrompt = prompt;

        openAiClient.stream(fullPrompt, chunk -> {
            try {
                // chunk는 절대 가공하지 말고 그대로 보낸다
                emitter.send(SseEmitter.event().data(chunk).build());
            } catch (Exception e) {
                emitter.completeWithError(e);
            }
        });


        emitter.onCompletion(() -> {});
        emitter.onTimeout(emitter::complete);
    }
}
