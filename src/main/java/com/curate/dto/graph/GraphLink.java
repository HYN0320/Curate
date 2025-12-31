package com.curate.dto.graph;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GraphLink {
    private String source;   // user or ai
    private String target;   // tag or keyword
    private int value;       // weight
}
