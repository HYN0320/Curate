package com.curate.repository;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.card.SummaryCardTag;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SummaryCardTagRepository  extends JpaRepository<SummaryCardTag, Integer> {
    List<SummaryCardTag> findByCard(SummaryCard card);
}
