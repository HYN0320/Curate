package com.curate.service;

import com.curate.domain.card.SourceType;
import com.curate.domain.card.SummaryCard;
import com.curate.domain.file.PdfFile;
import com.curate.domain.search.SearchHistory;
import com.curate.domain.user.User;
import com.curate.dto.card.*;
import com.curate.repository.SearchHistoryRepository;
import com.curate.repository.SummaryCardRepository;
import com.curate.repository.UserRepository;
import com.curate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class SummaryService {

    private final AiService aiService;
    private final UrlService urlService;
    private final PdfService pdfService;
    private final SummaryCardRepository summaryCardRepository;
    private final UserRepository userRepository;
    private final SearchHistoryRepository historyRepository;

    // ⭐ SearchHistory 저장 (SummaryCard 포함)
    private void saveHistory(String keyword, SummaryCard card) {
        historyRepository.save(
                SearchHistory.builder()
                        .user(currentUser())
                        .keyword(keyword)
                        .summaryCard(card)      // 🔥 매우 중요: FK 연결
                        .createdAt(LocalDateTime.now())
                        .build()
        );
    }

    // TEXT 요약
    public SummaryCardResponse summarizeText(TextRequest req) {

        SummaryResult result = aiService.fullSummary(req.getText());

        SummaryCard card = SummaryCard.builder()
                .user(currentUser())
                .originalText(req.getText())
                .summary(result.getSummary())
                .keywords(result.getKeywords())
                .sourceType(SourceType.TEXT)
                .title(result.getTitle())
                .build();

        summaryCardRepository.save(card);

        saveHistory(req.getText(), card);   // ⭐ SummaryCard 포함

        return SummaryCardResponse.from(card);
    }

    // URL 요약
    public SummaryCardResponse summarizeUrl(UrlRequest req) {

        String html = urlService.fetchHtml(req.getUrl());
        String extracted = urlService.extractMainText(html);

        SummaryResult result = aiService.fullSummary(extracted);

        SummaryCard card = SummaryCard.builder()
                .user(currentUser())
                .sourceUrl(req.getUrl())
                .originalText(extracted)
                .summary(result.getSummary())
                .keywords(result.getKeywords())
                .sourceType(SourceType.URL)
                .title(result.getTitle())
                .build();

        summaryCardRepository.save(card);

        saveHistory(req.getUrl(), card);   // ⭐ URL 저장 + SummaryCard 연결

        return SummaryCardResponse.from(card);
    }

    // PDF 요약
    public SummaryCardResponse summarizePdf(MultipartFile file) {

        PdfFile savedPdf = pdfService.savePdf(file);
        String extracted = pdfService.extractText(savedPdf);

        SummaryResult result = aiService.fullSummary(extracted);

        SummaryCard card = SummaryCard.builder()
                .user(currentUser())
                .pdfFile(savedPdf)
                .originalText(extracted)
                .summary(result.getSummary())
                .keywords(result.getKeywords())
                .sourceType(SourceType.PDF)
                .title(result.getTitle())
                .build();

        summaryCardRepository.save(card);

        saveHistory(file.getOriginalFilename(), card);  // ⭐ 파일명 + FK 연결

        return SummaryCardResponse.from(card);
    }

    // 자동 리서치
    public SummaryCardResponse research(ResearchRequest req) {

        ResearchResult result = aiService.fullResearch(req.getTopic());

        SummaryCard card = SummaryCard.builder()
                .user(currentUser())
                .originalText(result.getRaw())
                .summary(result.getSummary())
                .keywords(result.getKeywords())
                .sourceType(SourceType.RESEARCH)
                .title(result.getTitle())
                .build();

        summaryCardRepository.save(card);

        saveHistory(req.getTopic(), card); // ⭐ Topic + SummaryCard

        return SummaryCardResponse.from(card);
    }

    private User currentUser() {
        return userRepository.findByEmail(SecurityUtil.getLoginUserEmail())
                .orElseThrow(() -> new RuntimeException("로그인된 사용자 없음"));
    }
    public SummaryCard getCardDetail(Long cardId) {
        return summaryCardRepository.findById(cardId)
                .orElseThrow(() -> new RuntimeException("카드가 존재하지 않습니다."));
    }
}