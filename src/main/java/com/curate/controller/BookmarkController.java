package com.curate.controller;

import com.curate.domain.folder.Bookmark;
import com.curate.dto.file.BookmarkResponse;
import com.curate.service.BookmarkService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/bookmark")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    @PostMapping("/toggle/{cardId}")
    public boolean toggle(@PathVariable Long cardId) {
        return bookmarkService.toggleBookmark(cardId);
    }

    @GetMapping("/check/{cardId}")
    public boolean check(@PathVariable Long cardId) {
        return bookmarkService.checkBookmark(cardId);
    }

    // 🚀 Bookmark 리스트는 DTO로 반환해야 JSON 직렬화 에러 안 난다
    @GetMapping("/list")
    public List<BookmarkResponse> list() {
        return bookmarkService.getBookmarks();
    }
}

