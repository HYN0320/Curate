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
import java.util.stream.Collectors;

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

    // ================================ 북마크 토글 ================================
    public boolean toggleBookmark(Long cardId) {
        User user = currentUser();
        SummaryCard card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("카드 없음"));

        return bookmarkRepository.findByUserAndCard(user, card)
                .map(existing -> {
                    bookmarkRepository.delete(existing);
                    return false; // 해제됨
                })
                .orElseGet(() -> {
                    Bookmark newMark = Bookmark.builder()
                            .user(user)
                            .card(card)
                            .folder(null)
                            .build();
                    bookmarkRepository.save(newMark);
                    return true; // 추가됨
                });
    }

    // ================================ 북마크 여부 체크 ================================
    public boolean checkBookmark(Long cardId) {
        User user = currentUser();
        SummaryCard card = cardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("카드 없음"));
        return bookmarkRepository.findByUserAndCard(user, card).isPresent();
    }

    // ================================ 북마크 리스트 조회 ================================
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
        ).collect(Collectors.toList());
    }

    // ================================ 북마크 수정 ================================
    public BookmarkResponse updateBookmark(Long bookmarkId, String newTitle, String newSummary) {
        User user = currentUser();
        Bookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("북마크 없음"));

        if (!bookmark.getUser().equals(user)) {
            throw new RuntimeException("이 북마크를 수정할 권한이 없습니다.");
        }

        SummaryCard card = bookmark.getCard();
        card.setTitle(newTitle);
        card.setSummary(newSummary);

        cardRepository.save(card);

        return BookmarkResponse.builder()
                .bookmarkId(bookmark.getBookmarkId())
                .cardId(card.getCardId())
                .title(card.getTitle())
                .summary(card.getSummary())
                .keywords(card.getKeywords())
                .build();
    }

    // ================================ 북마크 삭제 ================================
    public void deleteBookmark(Long bookmarkId) {
        User user = currentUser();
        Bookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("북마크 없음"));

        if (!bookmark.getUser().equals(user)) {
            throw new RuntimeException("이 북마크를 삭제할 권한이 없습니다.");
        }

        bookmarkRepository.delete(bookmark);
    }


}
