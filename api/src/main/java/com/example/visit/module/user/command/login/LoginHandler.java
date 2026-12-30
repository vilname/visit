package com.example.visit.module.user.command.login;

import com.example.visit.entity.User;
import com.example.visit.module.user.repository.UserRepository;
import com.example.visit.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class LoginHandler {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public LoginHandler(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public LoginResult handler(LoginCommand command) {
        User user = userRepository.findByEmail(command.email())
                .orElseThrow(() -> new RuntimeException("Неверное имя пользователя или пароль"));
        if (!passwordEncoder.matches(command.password(), user.getPassword())) {
            throw new RuntimeException("Неверное имя пользователя или пароль");
        }

        return new LoginResult(jwtUtil.generateToken(user.getUsername()));
    }
}
