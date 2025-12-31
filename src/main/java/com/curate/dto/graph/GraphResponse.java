package com.curate.dto.graph;

import lombok.*;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GraphResponse {
    private List<GraphNode> nodes;
    private List<GraphLink> links;

    public static GraphResponse empty() {
        return GraphResponse.builder()
                .nodes(List.of())
                .links(List.of())
                .build();
    }
}
