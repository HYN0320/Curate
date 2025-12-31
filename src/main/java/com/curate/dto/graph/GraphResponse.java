package com.curate.dto.graph;

import lombok.Builder;
import lombok.Data;
import org.hibernate.graph.GraphNode;

import java.util.List;

@Data
@Builder
public class GraphResponse {
    private List<GraphNode> nodes;
    private List<GraphLink> links;
}
