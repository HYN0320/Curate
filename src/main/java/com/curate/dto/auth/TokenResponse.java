// src/main/java/com/curate/dto/auth/TokenResponse.java
package com.curate.dto.auth;

import lombok.Data;

@Data
public class TokenResponse {
    private String token;

    public TokenResponse(String token) {
        this.token = token;
    }
}