package com.example.visit.module.user.login;

import jakarta.validation.constraints.NotBlank;

public record LoginCommand(
        @NotBlank(message = "Имя пользователя не может быть пустым")
        String username,

        @NotBlank(message = "Пароль не может быть пустым")
        String password
) {
}