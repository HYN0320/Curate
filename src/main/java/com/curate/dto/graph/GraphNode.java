package com.curate.dto.graph;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GraphEdge {
    private Long source;
    private Long target;
    private int weight;
}
