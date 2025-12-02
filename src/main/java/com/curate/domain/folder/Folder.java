package com.curate.domain.folder;

import com.curate.domain.BaseEntity;
import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "folder")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Folder extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long folderId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String name;
}
