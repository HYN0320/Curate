package com.curate.controller;

import com.curate.dto.card.HistoryGroupResponse;
import com.curate.service.HistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/history")
public class HistoryController {

    private final HistoryService historyService;

    @GetMapping("/list")
    public ResponseEntity<List<HistoryGroupResponse>> getHistory() {
        return ResponseEntity.ok(historyService.getHistoryList());
    }
}
