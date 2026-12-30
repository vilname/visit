package com.example.visit.module.user.command.login;

import jakarta.validation.constraints.NotBlank;

public record LoginCommand(
        @NotBlank(message = "Почта пользователя не может быть пустым")
        String email,

        @NotBlank(message = "Пароль не может быть пустым")
        String password
) {
}