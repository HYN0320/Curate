package com.curate.repository;

import com.curate.domain.search.SearchHistory;
import com.curate.domain.user.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SearchHistoryRepository extends JpaRepository<SearchHistory, Long> {

    List<SearchHistory> findByUserOrderByCreatedAtDesc(User user);
}
