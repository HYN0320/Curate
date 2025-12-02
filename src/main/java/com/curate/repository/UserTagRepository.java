package com.curate.repository;

import com.curate.domain.card.SummaryCardTag;
import com.curate.domain.tag.Tag;
import com.curate.domain.tag.UserTag;
import com.curate.domain.user.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserTagRepository extends JpaRepository<UserTag, Integer> {
    Optional<UserTag> findByUserAndTag(User user, Tag tag);
    List<UserTag> findByUserOrderByCountDesc(User user);
}
