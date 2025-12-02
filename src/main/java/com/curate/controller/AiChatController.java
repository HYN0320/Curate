package com.curate.controller;

import com.curate.dto.chat.ChatRequest;
import com.curate.dto.chat.ChatResponse;
import com.curate.service.AiChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequiredArgsConstructor
@RequestMapping("/chat")
@CrossOrigin(origins = "http://localhost:5174", allowCredentials = "true")
public class AiChatController {

    private final AiChatService aiChatService;

    @PostMapping("/card")
    public ChatResponse chatAboutCard(@RequestBody ChatRequest req) {
        return aiChatService.chatAboutCard(req);
    }

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamChat(
            @RequestParam Long cardId,
            @RequestParam String prompt
    ) {
        SseEmitter emitter = new SseEmitter(0L);
        aiChatService.streamChat(cardId, prompt, emitter);
        return emitter;
    }

}
