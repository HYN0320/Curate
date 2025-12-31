package com.curate.controller;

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

    @GetMapping("/list")
    public List<BookmarkResponse> list() {
        return bookmarkService.getBookmarks();
    }

    @PutMapping("/update/{bookmarkId}")
    public BookmarkResponse updateBookmark(@PathVariable Long bookmarkId,
                                           @RequestParam String newTitle,
                                           @RequestParam String newSummary) {
        return bookmarkService.updateBookmark(bookmarkId, newTitle, newSummary);
    }


}
