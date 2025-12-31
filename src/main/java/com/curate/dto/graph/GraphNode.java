package com.curate.dto.graph;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GraphNode {
    private String id;
    private int size;
    private int category;
    private String title;    // 카드용
    private String summary;  // 카드용
}
