package com.curate.controller;

import com.curate.domain.user.User;
import com.curate.dto.user.UserMeResponse;
import com.curate.repository.UserRepository;
import com.curate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/me")
    public ResponseEntity<UserMeResponse> getMyInfo() {

        // JWT 에서 현재 로그인된 email 꺼내기
        String email = SecurityUtil.getLoginUserEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("로그인된 사용자 정보 없음"));

        UserMeResponse response = UserMeResponse.builder()
                .userId(user.getUserId())
                .email(user.getEmail())
                .name(user.getName())
                .build();

        return ResponseEntity.ok(response);
    }
}
