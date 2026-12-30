package com.example.visit.controller.v1;

import com.example.visit.module.user.query.profile.ProfileHandler;
import com.example.visit.module.user.query.profile.ProfileResult;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@RequestMapping("/api/v1/lk")
@Tag(name = "Личный кабинет пользователя")
public class LKUserController {

    private final ProfileHandler profileHandler;

    @Operation(summary = "Детальная информация о пользователе")
    @GetMapping("/profile")
    public ResponseEntity<ProfileResult> profile(Authentication authentication) {

        ProfileResult profile = profileHandler.handler(authentication);

        return ResponseEntity.ok(profile);
    }
}
