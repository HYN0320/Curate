package com.curate.domain.card;

import com.curate.converter.StringListConverter;
import com.curate.domain.BaseEntity;
import com.curate.domain.file.PdfFile;
import com.curate.domain.search.FloatListConverter;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "summary_card")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SummaryCard extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long cardId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String title;

    @Column(columnDefinition = "LONGTEXT")
    private String originalText;

    @Column(columnDefinition = "LONGTEXT")
    private String summary;

    @ElementCollection
    @CollectionTable(name = "summary_keywords", joinColumns = @JoinColumn(name = "summary_id"))
    @Column(name = "keyword")
    private List<String> keywords = new ArrayList<>();

    private String category;

    @Enumerated(EnumType.STRING)
    private SourceType sourceType;

    private String sourceUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pdf_id")
    private PdfFile pdfFile;
}