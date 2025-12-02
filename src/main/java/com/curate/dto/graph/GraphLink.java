package com.curate.dto.graph;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GraphLink {
    private String source;
    private String target;
    private double weight;
    private String type;
}
