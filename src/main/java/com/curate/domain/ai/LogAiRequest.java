package com.curate.domain.ai;

import com.curate.domain.BaseEntity;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "log_ai_request")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class LogAiRequest extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long logId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(columnDefinition = "LONGTEXT")
    private String requestText;

    private Integer responseLen;

    private Double costEstimate;
}
