package com.curate.controller;

import com.curate.domain.card.SummaryCard;
import com.curate.dto.card.*;
import com.curate.service.SummaryService;
import com.curate.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequiredArgsConstructor
@RequestMapping("/summary")
public class SummaryController {

    private final SummaryService summaryService;
    private final AiService aiService;

    @PostMapping("/text")
    public SummaryCardResponse text(@RequestBody TextRequest req) {
        return summaryService.summarizeText(req);
    }

    @PostMapping("/url")
    public SummaryCardResponse url(@RequestBody UrlRequest req) {
        return summaryService.summarizeUrl(req);
    }

    @PostMapping("/pdf")
    public SummaryCardResponse pdf(@RequestParam("file") MultipartFile file) {
        return summaryService.summarizePdf(file);
    }

    @PostMapping("/research")
    public SummaryCardResponse research(@RequestBody ResearchRequest req) {
        return summaryService.research(req);
    }

    // ================================
    // ChatGPT 스타일 Streaming 요약
    // ================================
    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter stream(@RequestParam String text) {
        SseEmitter emitter = new SseEmitter(0L);
        aiService.streamSummary(text, emitter);
        return emitter;
    }

    @GetMapping("/{cardId}")
    public SummaryCardResponse getCardDetail(@PathVariable Long cardId) {
        SummaryCard card = summaryService.getCardDetail(cardId);
        return SummaryCardResponse.from(card);
    }
}
