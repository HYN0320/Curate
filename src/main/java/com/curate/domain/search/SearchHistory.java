package com.curate.domain.search;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SearchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long searchId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String keyword;     // 입력 텍스트/URL/topic/파일명

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id")
    private SummaryCard summaryCard;  // 🔥 히스토리를 클릭하면 카드 불러오도록

    private LocalDateTime createdAt;


}