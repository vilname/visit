package com.example.visit.module.user.register;

import com.example.visit.entity.Role;
import com.example.visit.entity.User;
import com.example.visit.exception.UsernameAlreadyExistsException;
import com.example.visit.module.user.command.register.RegisterCommand;
import com.example.visit.module.user.command.register.RegisterHandler;
import com.example.visit.module.user.repository.UserRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RegisterHandlerTest {

    @Mock
    private UserRepository userRepository;

    @Spy
    private PasswordEncoder passwordEncoder = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder();

    @InjectMocks
    private RegisterHandler registerHandler;

    @Test
    @DisplayName("Успешная регистрация пользователя")
    void handler_shouldRegisterUserSuccessfully() {
        RegisterCommand command = new RegisterCommand("testuser", "Password1");

        when(userRepository.existsByEmail("testuser")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(new User());

        registerHandler.handler(command);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).existsByEmail("testuser");
        verify(userRepository).save(userCaptor.capture());

        User savedUser = userCaptor.getValue();
        assertEquals("testuser", savedUser.getUsername());
        assertNotEquals("Password1", savedUser.getPassword());

        String userRole = savedUser.getRoles().stream().findFirst().get().getRole();
        assertEquals("ROLE_USER", userRole);
    }

    @Test
    @DisplayName("Ошибка при регистрации пользователя с существующим именем")
    void handler_shouldThrowWhenUsernameAlreadyExists() {
        RegisterCommand command = new RegisterCommand("existing", "Password1");

        when(userRepository.existsByEmail("existing")).thenReturn(true);

        assertThrows(UsernameAlreadyExistsException.class, () -> registerHandler.handler(command));

        verify(userRepository, never()).save(any());
    }

    @Test
    @DisplayName("Хеширование пароля")
    void handler_shouldEncodePassword() {
        RegisterCommand command = new RegisterCommand("testuser", "Password1");

        when(userRepository.existsByEmail("testuser")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(new User());

        registerHandler.handler(command);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());

        User savedUser = userCaptor.getValue();
        assertTrue(passwordEncoder.matches("Password1", savedUser.getPassword()));
    }

    @Test
    @DisplayName("Установка роли пользователя")
    void handler_shouldSetEnabledTrue() {
        RegisterCommand command = new RegisterCommand("testuser", "Password1");

        when(userRepository.existsByEmail("testuser")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(new User());

        registerHandler.handler(command);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());

        assertTrue(userCaptor.getValue().isEnabled());
    }
}
