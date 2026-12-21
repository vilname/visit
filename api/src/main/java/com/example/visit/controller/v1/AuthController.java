package com.example.visit.controller.v1;

import com.example.visit.module.user.login.LoginHandler;
import com.example.visit.module.user.login.LoginResult;
import com.example.visit.module.user.register.RegisterHandler;
import com.example.visit.module.user.login.LoginCommand;
import com.example.visit.module.user.register.RegisterCommand;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final RegisterHandler registerHandler;
    private final LoginHandler loginHandler;

    @PostMapping("/register")
    public ResponseEntity<Void> register(@Valid @RequestBody RegisterCommand request) {

        registerHandler.handler(request);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResult> login(@Valid @RequestBody LoginCommand request) {
        LoginResult result = loginHandler.handler(request);

        return ResponseEntity.ok(result);
    }
}