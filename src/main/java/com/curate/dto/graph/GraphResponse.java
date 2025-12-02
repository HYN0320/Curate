package com.curate.dto.graph;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class GraphResponse {

    private List<GraphNode> nodes;
    private List<GraphLink> links;

    public static GraphResponse empty() {
        return new GraphResponse(List.of(), List.of());
    }
}
