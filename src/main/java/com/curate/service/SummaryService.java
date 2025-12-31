package com.curate.service;

import com.curate.domain.card.SourceType;
import com.curate.domain.card.SummaryCard;
import com.curate.domain.card.SummaryCardTag;
import com.curate.domain.file.PdfFile;
import com.curate.domain.search.SearchHistory;
import com.curate.domain.tag.Tag;
import com.curate.domain.tag.UserTag;
import com.curate.domain.user.User;
import com.curate.dto.card.*;
import com.curate.repository.*;
import com.curate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SummaryService {

    private final AiService aiService;
    private final UrlService urlService;
    private final PdfService pdfService;
    private final SummaryCardRepository summaryCardRepository;
    private final UserRepository userRepository;
    private final SearchHistoryRepository historyRepository;
    private final TagRepository tagRepository;
    private final SummaryCardTagRepository summaryCardTagRepository;
    private final UserTagRepository userTagRepository;

    // ⭐ SearchHistory 저장
    private void saveHistory(String keyword, SummaryCard card) {
        historyRepository.save(
                SearchHistory.builder()
                        .user(currentUser())
                        .keyword(keyword)
                        .summaryCard(card)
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
        saveHistory(req.getText(), card);

        // ⭐ 태그 자동 생성 + 연결 추가
        addTagsToCard(card, result.getKeywords());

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
        saveHistory(req.getUrl(), card);

        // ⭐ 태그 자동 생성 + 연결
        addTagsToCard(card, result.getKeywords());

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
        saveHistory(file.getOriginalFilename(), card);

        // ⭐ 태그 자동 생성 + 연결
        addTagsToCard(card, result.getKeywords());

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
        saveHistory(req.getTopic(), card);

        // ⭐ 태그 자동 생성 + 연결
        addTagsToCard(card, result.getKeywords());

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

    // ⭐ 태그 자동 생성 + SummaryCardTag + UserTag 적용
    private void addTagsToCard(SummaryCard card, List<String> keywords) {

        User user = currentUser();

        for (String kw : keywords) {

            Tag tag = tagRepository.findByName(kw)
                    .orElseGet(() ->
                            tagRepository.save(Tag.builder().name(kw).build())
                    );

            summaryCardTagRepository.save(
                    SummaryCardTag.builder()
                            .card(card)
                            .tag(tag)
                            .build()
            );

            userTagRepository.findByUserAndTag(user, tag)
                    .ifPresentOrElse(
                            ut -> {
                                ut.setCount(ut.getCount() + 1);
                                userTagRepository.save(ut);
                            },
                            () -> userTagRepository.save(
                                    UserTag.builder()
                                            .user(user)
                                            .tag(tag)
                                            .count(1)
                                            .build()
                            )
                    );
        }
    }
}
