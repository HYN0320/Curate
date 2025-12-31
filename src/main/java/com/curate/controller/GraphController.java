package com.curate.controller;

import com.curate.domain.user.User;
import com.curate.dto.card.SummaryCardResponse;
import com.curate.dto.graph.GraphResponse;
import com.curate.service.GraphService;
import com.curate.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/graph")
@RequiredArgsConstructor
public class GraphController {

    private final GraphService graphService;
    private final UserRepository userRepository;

    // User Graph (북마크 기반)
    @GetMapping("/user")
    public GraphResponse userGraph(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow();
        return graphService.buildUserGraph(user);
    }

    @GetMapping("/all")
    public GraphResponse allGraph() {
        return graphService.buildAllGraph();
    }

    @GetMapping("/detail")
    public List<SummaryCardResponse> detail(@RequestParam String keyword) {
        return graphService.getDetail(keyword);
    }

}
