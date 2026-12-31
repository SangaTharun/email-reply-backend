
package com.email.email_reply.app;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

@Component
public class ApiSecurityFilter extends OncePerRequestFilter {

    private final byte[] expectedToken;
    private long windowStart = System.currentTimeMillis();
    private int requestCount = 0;

    private static final int LIMIT = 10;
    private static final long WINDOW_MS = 60_000;

    public ApiSecurityFilter(
            @Value("${app.security.token}") String token) {
        if (token == null || token.length() < 32) {
            throw new IllegalStateException(
                    "APP_SECURITY_TOKEN must be at least 32 characters");
        }
        this.expectedToken = token.getBytes(StandardCharsets.UTF_8);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getRequestURI()
                .equals("/api/email/generate");
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain chain)
            throws ServletException, IOException {

        // Browser CORS preflight is not an API invocation.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            chain.doFilter(request, response);
            return;
        }

        String supplied = request.getHeader("X-API-Key");

        if (supplied == null ||
                !MessageDigest.isEqual(
                        expectedToken,
                        supplied.getBytes(StandardCharsets.UTF_8))) {
            response.sendError(401, "Unauthorized");
            return;
        }

        synchronized (this) {
            long now = System.currentTimeMillis();

            if (now - windowStart >= WINDOW_MS) {
                windowStart = now;
                requestCount = 0;
            }

            if (requestCount >= LIMIT) {
                response.setHeader("Retry-After", "60");
                response.sendError(429, "Too Many Requests");
                return;
            }

            requestCount++;
        }

        chain.doFilter(request, response);
    }
}
