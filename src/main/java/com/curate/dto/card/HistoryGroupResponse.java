package com.curate.dto.card;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor
public class HistoryGroupResponse {
    private String date;
    private List<HistoryItemResponse> items;
}
