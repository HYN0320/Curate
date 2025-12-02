package com.curate.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenProvider jwtTokenProvider;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            filterChain.doFilter(request, response);
            return;
        }

        String token = jwtTokenProvider.resolveToken(request);

        // 디버깅 로그 강화
        System.out.println("JWT Filter - Raw Header: " + request.getHeader("Authorization"));
        System.out.println("JWT Filter - Extracted Token: '" + token + "'");

        // 토큰이 없거나 공백이면 바로 통과 (인증 없이)
        if (token == null || token.trim().isEmpty()) {
            System.out.println("JWT Filter - 토큰 없음 또는 공백");
            filterChain.doFilter(request, response);
            return;
        }

        try {
            if (jwtTokenProvider.validateToken(token)) {
                String email = jwtTokenProvider.getEmail(token);
                UserDetails userDetails = userDetailsService.loadUserByUsername(email);

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

                SecurityContextHolder.getContext().setAuthentication(authentication);
                System.out.println("JWT Filter - 인증 성공: " + email);
            } else {
                System.out.println("JWT Filter - 토큰 검증 실패 (만료 또는 위조)");
            }
        } catch (Exception e) {
            System.out.println("JWT Filter - 예외 발생: " + e.getClass().getSimpleName() + " - " + e.getMessage());
            // 보안상 상세 오류는 클라이언트에 노출하지 말 것
        }

        filterChain.doFilter(request, response);
    }
}