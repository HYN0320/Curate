package com.curate.dto.chat;

import lombok.Data;
import java.util.List;

@Data
public class ChatRequest {

    private Long cardId;                 // 어떤 카드인지
    private String userMessage;          // 유저 질문
}
