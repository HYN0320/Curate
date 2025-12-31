package com.curate.controller;

import com.curate.domain.card.SummaryCard;
import com.curate.domain.card.SummaryCardTag;
import com.curate.domain.tag.Tag;
import com.curate.domain.tag.UserTag;
import com.curate.domain.user.User;
import com.curate.repository.*;
import com.curate.util.SecurityUtil;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/tag")
public class TagController {

    private final UserTagRepository userTagRepository;
    private final SummaryCardTagRepository cardTagRepository;
    private final TagRepository tagRepository;
    private final SummaryCardRepository cardRepository;
    private final UserRepository userRepository;

    // ---------- DTO ----------
    @Getter
    @Setter
    public static class TagRequest {
        private String tag;
    }

    // ---------- GET MY TAGS ----------
    @GetMapping("/my")
    public List<String> getMyTags() {
        User user = currentUser();
        return userTagRepository.findByUserOrderByCountDesc(user)
                .stream()
                .map(ut -> ut.getTag().getName())
                .toList();
    }

    // ---------- GET CARD TAGS ----------
    @GetMapping("/card/{cardId}")
    public List<String> getCardTags(@PathVariable Long cardId) {
        SummaryCard card = cardRepository.findById(cardId).orElseThrow();
        return cardTagRepository.findByCard(card)
                .stream()
                .map(sct -> sct.getTag().getName())
                .toList();
    }

    // ---------- ADD TAG ----------
    @PostMapping("/add/{cardId}")
    public List<String> addTagToCard(
            @PathVariable Long cardId,
            @RequestBody TagRequest req
    ) {
        String tagName = req.getTag().trim().toLowerCase();

        User user = currentUser();
        SummaryCard card = cardRepository.findById(cardId).orElseThrow();

        Tag tag = tagRepository.findByName(tagName)
                .orElseGet(() -> tagRepository.save(Tag.builder().name(tagName).build()));

        boolean exists = cardTagRepository.findByCard(card).stream()
                .anyMatch(ct -> ct.getTag().getName().equals(tagName));

        if (!exists) {
            cardTagRepository.save(SummaryCardTag.builder()
                    .card(card)
                    .tag(tag)
                    .build());
        }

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

        return getCardTags(cardId);
    }

    // ---------- REMOVE TAG ----------
    @DeleteMapping("/remove/{cardId}")
    public List<String> removeTagFromCard(
            @PathVariable Long cardId,
            @RequestParam String name
    ) {
        SummaryCard card = cardRepository.findById(cardId).orElseThrow();

        String normalized = name.trim().toLowerCase();

        cardTagRepository.findByCard(card).stream()
                .filter(ct -> ct.getTag().getName().equals(normalized))
                .findFirst()
                .ifPresent(cardTagRepository::delete);

        return getCardTags(cardId);
    }

    // ---------- SEARCH TAG ----------
    @GetMapping("/search")
    public List<String> searchTags(@RequestParam String keyword) {
        keyword = keyword.toLowerCase();
        String finalKeyword = keyword;
        return tagRepository.findAll().stream()
                .map(Tag::getName)
                .filter(n -> n.contains(finalKeyword))
                .toList();
    }

    private User currentUser() {
        return userRepository.findByEmail(SecurityUtil.getLoginUserEmail())
                .orElseThrow(() -> new RuntimeException("로그인 정보 없음"));
    }
}

