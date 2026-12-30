package com.example.visit.controller.v1;

import com.example.visit.module.user.command.login.LoginHandler;
import com.example.visit.module.user.command.login.LoginResult;
import com.example.visit.module.user.command.register.RegisterHandler;
import com.example.visit.module.user.command.login.LoginCommand;
import com.example.visit.module.user.command.register.RegisterCommand;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/v1/auth")
@Tag(name = "Аутентификация", description = "Регистрация и вход")
public class AuthController {

    private final RegisterHandler registerHandler;
    private final LoginHandler loginHandler;

    @Operation(summary = "Регистрация пользователя", security = {})
    @PostMapping("/register")
    public ResponseEntity<Void> register(@Valid @RequestBody RegisterCommand request) {

        registerHandler.handler(request);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @Operation(summary = "Авторизация пользователя", security = {})
    @PostMapping("/login")
    public ResponseEntity<LoginResult> login(@Valid @RequestBody LoginCommand request) {
        LoginResult result = loginHandler.handler(request);

        return ResponseEntity.ok(result);
    }
}