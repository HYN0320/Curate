package com.curate.dto.card;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class HistoryItemResponse {
    private Long searchId;
    private String keyword;
    private Long cardId;
    private String time;
}