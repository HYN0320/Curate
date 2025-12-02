package com.curate.exception;

import lombok.Getter;

@Getter
public class CustomAiException extends RuntimeException {

    private final int code;

    public CustomAiException(String message, int code) {
        super(message);
        this.code = code;
    }
}
