package com.example.visit.module.user.login;

import com.example.visit.entity.Role;
import com.example.visit.entity.User;
import com.example.visit.module.user.command.login.LoginCommand;
import com.example.visit.module.user.command.login.LoginHandler;
import com.example.visit.module.user.command.login.LoginResult;
import com.example.visit.module.user.repository.UserRepository;
import com.example.visit.security.JwtUtil;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LoginHandlerTest {

    @Mock
    private UserRepository userRepository;

    @Spy
    private PasswordEncoder passwordEncoder = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();

    @Mock
    private JwtUtil jwtUtil;

    @InjectMocks
    private LoginHandler loginHandler;

    private User createUser(String email, String rawPassword, String roleName) {
        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setEnabled(true);
        user.setCreatedAt(java.time.Instant.now());

        Role role = new Role();
        role.setRole(roleName);
        role.setUser(user);
        user.setRoles(List.of(role));
        return user;
    }

    @Test
    @DisplayName("Успешный вход с валидными учетными данными")
    void handler_shouldReturnTokenWhenCredentialsAreValid() {
        LoginCommand command = new LoginCommand("test@mail.com", "Password1");
        User user = createUser("test@mail.com", "Password1", "ROLE_USER");

        when(userRepository.findByEmail("test@mail.com")).thenReturn(Optional.of(user));
        when(jwtUtil.generateToken("test@mail.com")).thenReturn("mock-jwt-token");

        LoginResult result = loginHandler.handler(command);

        assertNotNull(result);
        assertEquals("mock-jwt-token", result.token());
        verify(userRepository).findByEmail("test@mail.com");
        verify(jwtUtil).generateToken("test@mail.com");
    }

    @Test
    @DisplayName("Ошибка входа с неверными учетными данными")
    void handler_shouldThrowWhenUserNotFound() {
        LoginCommand command = new LoginCommand("unknown", "Password1");

        when(userRepository.findByEmail("unknown")).thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(RuntimeException.class, () -> loginHandler.handler(command));
        assertEquals("Неверное имя пользователя или пароль", exception.getMessage());

        verify(jwtUtil, never()).generateToken(anyString());
    }

    @Test
    @DisplayName("Ошибка входа с неверным паролем")
    void handler_shouldThrowWhenPasswordIsWrong() {
        LoginCommand command = new LoginCommand("test@mail.com", "WrongPassword");
        User user = createUser("test@mail.com", "Password1", "ROLE_USER");

        when(userRepository.findByEmail("test@mail.com")).thenReturn(Optional.of(user));

        RuntimeException exception = assertThrows(RuntimeException.class, () -> loginHandler.handler(command));
        assertEquals("Неверное имя пользователя или пароль", exception.getMessage());

        verify(jwtUtil, never()).generateToken(anyString());
    }

    @Test
    @DisplayName("Успешный вход с валидными учетными данными")
    void handler_shouldGenerateTokenWithUsername() {
        LoginCommand command = new LoginCommand("alice", "SecurePass2");
        User user = createUser("test@mail.com", "Password1", "ROLE_USER");

        when(userRepository.findByEmail("alice")).thenReturn(Optional.of(user));
        when(jwtUtil.generateToken("alice")).thenReturn("token-alice");

        LoginResult result = loginHandler.handler(command);

        assertEquals("token-alice", result.token());
    }
}
