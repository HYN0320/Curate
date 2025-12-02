package com.curate.service;

import com.curate.domain.search.SearchHistory;

import com.curate.domain.user.User;
import com.curate.dto.card.HistoryGroupResponse;
import com.curate.dto.card.HistoryItemResponse;
import com.curate.repository.SearchHistoryRepository;
import com.curate.repository.UserRepository;
import com.curate.util.SecurityUtil;
import lombok.Builder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HistoryService {

    private final SearchHistoryRepository historyRepository;
    private final UserRepository userRepository;

    public List<HistoryGroupResponse> getHistoryList() {

        User user = userRepository.findByEmail(SecurityUtil.getLoginUserEmail())
                .orElseThrow(() -> new RuntimeException("로그인 정보 없음"));

        List<SearchHistory> history = historyRepository.findByUserOrderByCreatedAtDesc(user);

        Map<String, List<SearchHistory>> grouped = history.stream()
                .collect(Collectors.groupingBy(
                        h -> h.getCreatedAt().toLocalDate().toString(),
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        return grouped.entrySet().stream()
                .map(entry -> HistoryGroupResponse.builder()
                        .date(entry.getKey())
                        .items(
                                entry.getValue().stream()
                                        .map(h -> HistoryItemResponse.builder()
                                                .searchId(h.getSearchId())
                                                .keyword(h.getKeyword())
                                                .cardId(h.getSummaryCard().getCardId())
                                                .time(h.getCreatedAt().toLocalTime().format(DateTimeFormatter.ofPattern("HH:mm")))
                                                .build()
                                        )
                                        .toList()
                        )
                        .build()
                )
                .toList();
    }
}
