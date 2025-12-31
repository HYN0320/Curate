package com.curate.service;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.tag.UserTag;
import com.curate.domain.user.User;
import com.curate.dto.graph.GraphNode;     // ✔ 우리의 DTO
import com.curate.dto.graph.GraphLink;
import com.curate.dto.graph.GraphResponse;

import com.curate.repository.UserRepository;
import com.curate.repository.UserTagRepository;
import com.curate.repository.SummaryCardRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class GraphService {

    private final UserTagRepository userTagRepository;
    private final UserRepository userRepository;
    private final SummaryCardRepository cardRepository;

    // -------------------------------
    // 🔵 User-centered Graph
    // -------------------------------
    public GraphResponse buildUserGraph(User user) {

        List<UserTag> tags = userTagRepository.findByUserOrderByCountDesc(user);

        List<GraphNode> nodes = new ArrayList<>();
        List<GraphLink> links = new ArrayList<>();

        // user 중앙 노드
        nodes.add(new GraphNode("user", 20, 1));

        for (UserTag ut : tags) {
            String tag = ut.getTag().getName();
            int count = ut.getCount();

            nodes.add(new GraphNode(tag, count, 2));
            links.add(new GraphLink("user", tag, count));
        }

        return GraphResponse.builder()
                .nodes(nodes)
                .links(links)
                .build();
    }

    // -------------------------------
    // 🟣 AI-centered Graph
    // -------------------------------
    public GraphResponse buildAiGraph() {

        List<SummaryCard> cards = cardRepository.findAll();
        Map<String, Integer> keywordCount = new HashMap<>();

        for (SummaryCard c : cards) {
            if (c.getKeywords() == null) continue;

            for (String kw : c.getKeywords()) {
                keywordCount.put(kw, keywordCount.getOrDefault(kw, 0) + 1);
            }
        }

        List<GraphNode> nodes = new ArrayList<>();
        List<GraphLink> links = new ArrayList<>();

        // AI 중앙 노드
        nodes.add(new GraphNode("AI", 20, 10));

        // 연결된 키워드 노드
        for (var entry : keywordCount.entrySet()) {
            String kw = entry.getKey();
            int count = entry.getValue();

            nodes.add(new GraphNode(kw, count, 11));
            links.add(new GraphLink("AI", kw, count));
        }

        return GraphResponse.builder()
                .nodes(nodes)
                .links(links)
                .build();
    }
}
