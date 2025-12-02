package com.curate.domain.file;

import com.curate.domain.BaseEntity;
import com.curate.domain.card.SummaryCard;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "source")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Source extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sourceId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id")
    private SummaryCard card;

    private String url;

    @Column(columnDefinition = "LONGTEXT")
    private String htmlRaw;

    @Column(columnDefinition = "LONGTEXT")
    private String extractedText;
}
