package com.example.visit.security;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilTest {

    private static final String TEST_SECRET = "ThisIsAVeryLongSecretKeyForJwtTokenValidationThatIsAtLeast256BitsLong!!";

    private JwtUtil createJwtUtil() {
        return new JwtUtil(TEST_SECRET);
    }

    @Test
    @DisplayName("Создание токена должно возвращать непустую строку")
    void generateToken_shouldReturnNonEmptyString() {
        JwtUtil jwtUtil = createJwtUtil();

        String token = jwtUtil.generateToken("testuser");

        assertNotNull(token);
        assertFalse(token.isEmpty());
    }

    @Test
    @DisplayName("Токен должен содержать правильное имя пользователя")
    void generateToken_shouldSetCorrectSubject() {
        JwtUtil jwtUtil = createJwtUtil();
        String username = "alice";

        String token = jwtUtil.generateToken(username);

        String extractedUsername = jwtUtil.extractUsername(token);
        assertEquals(username, extractedUsername);
    }

    @Test
    @DisplayName("Имя пользователя должно быть извлечено правильно")
    void extractUsername_shouldReturnCorrectUsername() {
        JwtUtil jwtUtil = createJwtUtil();
        String username = "bob123";

        String token = jwtUtil.generateToken(username);
        String extracted = jwtUtil.extractUsername(token);

        assertEquals(username, extracted);
    }

    @Test
    @DisplayName("Проверка токена должна возвращать true для валидного токена")
    void validateToken_shouldReturnTrueForValidToken() {
        JwtUtil jwtUtil = createJwtUtil();
        String token = jwtUtil.generateToken("testuser");

        assertTrue(jwtUtil.validateToken(token));
    }

    @Test
    @DisplayName("Проверка токена должна возвращать false для невалидного токена")
    void validateToken_shouldReturnFalseForInvalidToken() {
        JwtUtil jwtUtil = createJwtUtil();

        assertFalse(jwtUtil.validateToken("invalid.token.here"));
    }

    @Test
    @DisplayName("Проверка токена должна возвращать false для null токена")
    void validateToken_shouldReturnFalseForNullToken() {
        JwtUtil jwtUtil = createJwtUtil();

        assertFalse(jwtUtil.validateToken(null));
    }

    @Test
    @DisplayName("Проверка токена должна возвращать true для токена с правильным username")
    void extractUsername_shouldReturnCorrectUsernameForDifferentUsers() {
        JwtUtil jwtUtil = createJwtUtil();

        String token1 = jwtUtil.generateToken("user1");
        String token2 = jwtUtil.generateToken("user2");

        assertEquals("user1", jwtUtil.extractUsername(token1));
        assertEquals("user2", jwtUtil.extractUsername(token2));
    }

    @Test
    @DisplayName("Генерация токена должна возвращать уникальные токены")
    void generateToken_shouldProduceUniqueTokensPerCall() {
        JwtUtil jwtUtil = createJwtUtil();

        String token1 = jwtUtil.generateToken("testuser");
        String token2 = jwtUtil.generateToken("testuser");

        assertNotEquals(token1, token2);
    }
}
