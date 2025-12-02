package com.curate.dto.card;

import com.curate.domain.card.SummaryCard;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class SummaryCardResponse {

    private Long cardId;
    private String title;
    private String summary;
    private String originalText;
    private List<String> keywords;
    private String sourceType;
    private String sourceUrl;

    public static SummaryCardResponse from(SummaryCard card) {
        return SummaryCardResponse.builder()
                .cardId(card.getCardId())
                .title(card.getTitle())
                .summary(card.getSummary())
                .originalText(card.getOriginalText())
                .keywords(card.getKeywords())
                .sourceType(card.getSourceType().name())
                .sourceUrl(card.getSourceUrl())
                .build();
    }
}
