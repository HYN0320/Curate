package com.curate.domain.ai;

import com.curate.domain.BaseEntity;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "research_session")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class ResearchSession extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long researchId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String topic;

    @Enumerated(EnumType.STRING)
    private ResearchStatus status;
}
