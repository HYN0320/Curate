package com.curate.dto.card;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
public class ResearchResult {
    private String raw;            // 리서치 원문 (수집된 내용)
    private String summary;        // 요약
    private List<String> keywords; // 키워드 리스트
    private String title;          // 생성된 제목
}
