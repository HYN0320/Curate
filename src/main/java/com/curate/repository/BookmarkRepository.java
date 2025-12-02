package com.curate.repository;

import com.curate.domain.folder.Bookmark;
import com.curate.domain.user.User;
import com.curate.domain.card.SummaryCard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {

    Optional<Bookmark> findByUserAndCard(User user, SummaryCard card);

    List<Bookmark> findByUser(User user);
}
