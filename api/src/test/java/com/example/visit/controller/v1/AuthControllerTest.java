package com.example.visit.controller.v1;

import com.example.visit.exception.GlobalExceptionHandler;
import com.example.visit.exception.UsernameAlreadyExistsException;
import com.example.visit.module.user.command.login.LoginHandler;
import com.example.visit.module.user.command.login.LoginResult;
import com.example.visit.module.user.command.register.RegisterHandler;
import com.example.visit.module.user.command.login.LoginCommand;
import com.example.visit.module.user.command.register.RegisterCommand;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class AuthControllerTest {

    private MockMvc mockMvc;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private RegisterHandler registerHandler;

    @Mock
    private LoginHandler loginHandler;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        AuthController controller = new AuthController(registerHandler, loginHandler);
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("Успешная регистрация")
    void register_shouldReturn201WhenSuccessful() throws Exception {
        RegisterCommand request = new RegisterCommand("testuser", "Password1");

        doNothing().when(registerHandler).handler(any(RegisterCommand.class));

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());

        verify(registerHandler).handler(any(RegisterCommand.class));
    }

    @Test
    @DisplayName("Ошибка при регистрации с существующим именем")
    void register_shouldReturn409WhenUsernameAlreadyExists() throws Exception {
        RegisterCommand request = new RegisterCommand("existing", "Password1");

        doThrow(new UsernameAlreadyExistsException("existing"))
                .when(registerHandler).handler(any(RegisterCommand.class));

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").exists());

        verify(registerHandler).handler(any(RegisterCommand.class));
    }

    @Test
    @DisplayName("Ошибка при регистрации с невалидными данными")
    void register_shouldReturn400WhenValidationFails() throws Exception {
        RegisterCommand request = new RegisterCommand("ab", "short");

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());

        verify(registerHandler, never()).handler(any());
    }

    @Test
    @DisplayName("Успешный вход")
    void login_shouldReturn200WithTokenWhenSuccessful() throws Exception {
        LoginCommand request = new LoginCommand("testuser", "Password1");
        LoginResult response = new LoginResult("mock-jwt-token");

        when(loginHandler.handler(any(LoginCommand.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mock-jwt-token"));

        verify(loginHandler).handler(any(LoginCommand.class));
    }

    @Test
    @DisplayName("Ошибка при входе с невалидными данными")
    void login_shouldReturn400WhenValidationFails() throws Exception {
        LoginCommand request = new LoginCommand("", "");

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());

        verify(loginHandler, never()).handler(any());
    }
}
