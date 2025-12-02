package com.curate.repository;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.card.SummaryCardTag;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SummaryCardTagRepository  extends JpaRepository<SummaryCardTag, Integer> {
    List<SummaryCardTag> findByCard(SummaryCard card);
    List<SummaryCardTag> findByCardIn(List<SummaryCard> cards);

    // 🔥 특정 태그 이름으로 SummaryCard 조회 (Detail API)
    List<SummaryCardTag> findByTag_Name(String name);
}
