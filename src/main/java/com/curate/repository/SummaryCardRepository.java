package com.curate.repository;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.user.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SummaryCardRepository extends JpaRepository<SummaryCard, Long> {

    List<SummaryCard> findByUser(User user);

    List<SummaryCard> findBookmarkedByUser(User user);

//    List<SummaryCard> findByKeywordsContaining(String keyword);
}
