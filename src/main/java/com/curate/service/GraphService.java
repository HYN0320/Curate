package com.curate.service;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.card.SummaryCardTag;
import com.curate.domain.search.SearchHistory;
import com.curate.domain.user.User;

import com.curate.dto.graph.*;
import com.curate.repository.*;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class GraphService {

    private final SummaryCardRepository cardRepository;
    private final SummaryCardTagRepository cardTagRepository;
    private final SearchHistoryRepository searchRepo;

    /* Stopwords */
    private final Set<String> stopwords = Set.of("오늘","지금","어때","좀","좀요","해줘","알려줘","무엇","뭐야");

    private Set<String> tokenize(String s) {
        String[] raw = s.toLowerCase().split("\\s+");
        Set<String> words = new HashSet<>();
        for (String w : raw) if (!stopwords.contains(w)) words.add(w);
        return words;
    }

    private double jaccard(String a, String b) {
        Set<String> w1 = tokenize(a);
        Set<String> w2 = tokenize(b);

        Set<String> inter = new HashSet<>(w1);
        inter.retainAll(w2);

        Set<String> uni = new HashSet<>(w1);
        uni.addAll(w2);

        return uni.isEmpty() ? 0 : (double) inter.size() / uni.size();
    }

    /* embedding 제거 → cosine 삭제됨 */

    /* Link 생성 */
    private List<GraphLink> buildLinks(List<GraphNode> nodes) {

        List<GraphLink> links = new ArrayList<>();

        for (int i=0; i<nodes.size(); i++) {
            for (int j=i+1; j<nodes.size(); j++) {

                GraphNode A = nodes.get(i);
                GraphNode B = nodes.get(j);

                double weight = 0;
                String type = null;

                // 1) keyword Jaccard
                double jac = jaccard(A.id, B.id);
                if (jac >= 0.15) {
                    weight = jac;
                    type = "keyword";
                }

                // 2) same category
                if (A.category == B.category && weight < 0.15) {
                    weight = 0.15;
                    type = "category";
                }

                if (type != null) {
                    links.add(new GraphLink(A.id, B.id, weight, type));
                }
            }
        }

        return links;
    }

    /* User Graph */
    public GraphResponse buildUserGraph(User user) {

        List<SummaryCard> cards = cardRepository.findBookmarkedByUser(user);
        if (cards.isEmpty()) return GraphResponse.empty();

        List<SummaryCardTag> cardTags = cardTagRepository.findByCardIn(cards);

        Set<String> tagNames = new HashSet<>();
        for (SummaryCardTag ct : cardTags)
            tagNames.add(ct.getTag().getName());

        List<GraphNode> nodes = tagNames.stream()
                .map(t -> new GraphNode(t, 10, 1, null))  // embedding 제거
                .toList();

        List<GraphLink> links = buildLinks(nodes);

        return new GraphResponse(nodes, links);
    }

    /* AI Graph */
    public GraphResponse buildAiGraph(User user) {

        List<SearchHistory> histories = searchRepo.findByUserOrderByCreatedAtDesc(user);
        if (histories.isEmpty()) return GraphResponse.empty();

        Map<String, SearchHistory> unique = new LinkedHashMap<>();
        for (SearchHistory h : histories) unique.putIfAbsent(h.getKeyword(), h);

        List<GraphNode> nodes = new ArrayList<>();
        for (SearchHistory h : unique.values()) {
            nodes.add(new GraphNode(
                    h.getKeyword(),
                    10,
                    2,
                    null   // ❌ embedding 제거
            ));
        }

        List<GraphLink> links = buildLinks(nodes);

        return new GraphResponse(nodes, links);
    }

    public List<SummaryCard> getDetail(String keyword) {
        return cardTagRepository.findByTag_Name(keyword)
                .stream()
                .map(SummaryCardTag::getCard)
                .distinct()
                .toList();
    }
}
