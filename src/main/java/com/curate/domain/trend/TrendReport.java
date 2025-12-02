package com.curate.domain.trend;

import com.curate.domain.BaseEntity;
import com.curate.domain.tag.Tag;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
@Entity
@Table(name = "trend_report")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class TrendReport extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reportId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tag_id")
    private Tag tag;

    @Column(columnDefinition = "LONGTEXT")
    private String summary;

    @Column(columnDefinition = "LONGTEXT")
    private String insight;

    @Column(columnDefinition = "JSON")
    private String chartData;
}
