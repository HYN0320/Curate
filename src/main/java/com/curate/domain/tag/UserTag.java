package com.curate.domain.tag;

import com.curate.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
@Table(name = "user_tag")
public class UserTag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")  // DB PK 컬럼명과 매칭
    private Long userTagId;

    @ManyToOne
    @JoinColumn(name = "user_id")  // 기존 DB 컬럼
    private User user;

    @ManyToOne
    @JoinColumn(name = "tag_id")   // 기존 DB 컬럼
    private Tag tag;

    private int count;
}

