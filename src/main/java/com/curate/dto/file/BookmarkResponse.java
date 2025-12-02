package com.curate.dto.file;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Builder
public class BookmarkResponse {
    private Long bookmarkId;
    private Long cardId;
    private String title;
    private String summary;
    private List<String> keywords;
}
