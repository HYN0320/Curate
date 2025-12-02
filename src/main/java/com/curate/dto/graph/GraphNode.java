package com.curate.dto.graph;


import lombok.Data;

import java.util.List;

@Data
public class GraphNode {
    public String id;
    public int size;
    public int category;
    public List<Float> embedding;   // 변경됨

    public GraphNode(String id, int size, int category, List<Float> embedding) {
        this.id = id;
        this.size = size;
        this.category = category;
        this.embedding = embedding;
    }
}