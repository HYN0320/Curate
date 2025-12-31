package com.curate.service;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.user.User;
import com.curate.dto.card.SummaryCardResponse;
import com.curate.dto.graph.*;

import com.curate.repository.SummaryCardRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class GraphService {

    private final SummaryCardRepository cardRepository;

    /* ============================================================
       Keyword–Card Bipartite Graph 생성 (완성본)
    ============================================================ */
    private GraphResponse buildGraph(List<SummaryCard> cards, int keywordCategory, int cardCategory) {

        List<GraphNode> nodes = new ArrayList<>();
        List<GraphLink> links = new ArrayList<>();

        Set<String> keywordSet = new HashSet<>();
        Set<String> cardIds = new HashSet<>();

        /* --------------------------------------------
           1) Keyword 등장 빈도 수집
        --------------------------------------------- */
        Map<String, Integer> keywordCountMap = new HashMap<>();

        for (SummaryCard card : cards) {
            if (card.getKeywords() == null) continue;
            for (String kw : card.getKeywords()) {
                keywordCountMap.put(kw, keywordCountMap.getOrDefault(kw, 0) + 1);
            }
        }

        /* --------------------------------------------
           2) 등장 빈도 기반 size 계산
           최소 size = 8, 최대 size = 30
        --------------------------------------------- */
        Map<String, Integer> keywordSizeMap = new HashMap<>();

        int minCount = 1;
        int maxCount = keywordCountMap.values().stream()
                .max(Integer::compareTo)
                .orElse(1);

        for (String kw : keywordCountMap.keySet()) {
            int count = keywordCountMap.get(kw);

            // scale size
            int size = 8 + (int) ((double) (count - minCount) / (maxCount - minCount + 1) * 22);

            keywordSizeMap.put(kw, size);
        }

        /* --------------------------------------------
           3) 노드 + 링크 생성
        --------------------------------------------- */
        for (SummaryCard card : cards) {

            String cardNodeId = "card-" + card.getCardId();

            // 카드 노드
            if (!cardIds.contains(cardNodeId)) {
                nodes.add(new GraphNode(
                        cardNodeId,
                        14,          // card node size
                        cardCategory,
                        card.getTitle(),
                        card.getSummary()
                ));
                cardIds.add(cardNodeId);
            }

            // 키워드 노드
            if (card.getKeywords() == null) continue;

            for (String kw : card.getKeywords()) {

                if (!keywordSet.contains(kw)) {
                    nodes.add(new GraphNode(
                            kw,
                            keywordSizeMap.getOrDefault(kw, 10),  // 등장 빈도 기반 size
                            keywordCategory,
                            null,
                            null
                    ));
                    keywordSet.add(kw);
                }

                // 링크: Card -> Keyword
                links.add(new GraphLink(cardNodeId, kw, 1));
            }
        }

        return new GraphResponse(nodes, links);
    }


    /* ============================================================
       User Graph
    ============================================================ */
    public GraphResponse buildUserGraph(User user) {
        try {
            List<SummaryCard> cards = cardRepository.findBookmarkedByUser(user);
            return buildGraph(cards, 1, 2);
        } catch (Exception e) {
            log.error("❌ UserGraph Error", e);
            return GraphResponse.empty();
        }
    }

    /* ============================================================
       All Graph
    ============================================================ */
    public GraphResponse buildAllGraph() {
        try {
            List<SummaryCard> cards = cardRepository.findAll();
            return buildGraph(cards, 1, 2);
        } catch (Exception e) {
            log.error("❌ AllGraph Error", e);
            return GraphResponse.empty();
        }
    }

    /* ============================================================
       Keyword 상세 조회
    ============================================================ */
    public List<SummaryCardResponse> getDetail(String keyword) {
        return cardRepository.findByKeywordsContaining(keyword)
                .stream()
                .map(SummaryCardResponse::from)
                .toList();
    }
}
