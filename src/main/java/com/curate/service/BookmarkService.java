package com.curate.service;

import com.curate.domain.folder.Bookmark;
import com.curate.domain.card.SummaryCard;
import com.curate.domain.user.User;
import com.curate.dto.file.BookmarkResponse;
import com.curate.repository.BookmarkRepository;
import com.curate.repository.SummaryCardRepository;
import com.curate.repository.UserRepository;
import com.curate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final SummaryCardRepository cardRepository;
    private final UserRepository userRepository;

    private User currentUser() {
        return userRepository.findByEmail(SecurityUtil.getLoginUserEmail())
                .orElseThrow(() -> new RuntimeException("로그인된 사용자 없음"));
    }

    // ================================
    // ⭐ 1) 북마크 토글
    // ================================
    public boolean toggleBookmark(Long cardId) {

        User user = currentUser();
        SummaryCard card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("카드 없음"));

        // 이미 북마크 되어있는지 체크
        return bookmarkRepository.findByUserAndCard(user, card)
                .map(existing -> {
                    bookmarkRepository.delete(existing);
                    return false; // 해제됨
                })
                .orElseGet(() -> {
                    Bookmark newMark = Bookmark.builder()
                            .user(user)
                            .card(card)
                            .folder(null)   // 기본 폴더 없음
                            .build();
                    bookmarkRepository.save(newMark);
                    return true; // 추가됨
                });
    }

    // ================================
    // ⭐ 2) 북마크 여부 체크
    // ================================
    public boolean checkBookmark(Long cardId) {

        User user = currentUser();


        SummaryCard card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("카드 없음"));

        return bookmarkRepository.findByUserAndCard(user, card).isPresent();
    }

    // ================================
    // ⭐ 3) 전체 북마크 리스트
    // ================================
    public List<Bookmark> getBookmarkList() {
        return bookmarkRepository.findByUser(currentUser());
    }
    public List<BookmarkResponse> getBookmarks() {

        User user = currentUser();

        List<Bookmark> list = bookmarkRepository.findByUser(user);

        return list.stream().map(b ->
                BookmarkResponse.builder()
                        .bookmarkId(b.getBookmarkId())
                        .cardId(b.getCard().getCardId())
                        .title(b.getCard().getTitle())
                        .summary(b.getCard().getSummary())
                        .keywords(b.getCard().getKeywords())
                        .build()
        ).toList();
    }

}
