package com.example.visit.module.user.command.register;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterCommand(
        @NotBlank(message = "Имя пользователя не может быть пустым")
        @Size(min = 3, max = 50, message = "Имя пользователя должно быть от 3 до 50 символов")
        @Email(message = "Некорректный формат email")
        @Schema(description = "Email пользователя", example = "user@example.com")
        String email,

        @NotBlank(message = "Пароль не может быть пустым")
        @Size(min = 8, max = 100, message = "Пароль должен быть от 8 до 100 символов")
        @Pattern(regexp = "^(?=.*[0-9])(?=.*[a-zA-Z]).+$", message = "Пароль должен содержать хотя бы одну букву и одну цифру")
        @Schema(description = "Пароль", example = "Password123")
        String password
) {
}