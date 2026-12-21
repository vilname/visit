package com.example.visit.module.user.register;

import com.example.visit.entity.User;
import com.example.visit.exception.UsernameAlreadyExistsException;
import com.example.visit.module.user.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class RegisterHandler {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public RegisterHandler(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public void handler(RegisterCommand command) {
        if (userRepository.existsByUsername(command.username())) {
            throw new UsernameAlreadyExistsException(command.username());
        }
        User user = new User();
        user.setUsername(command.username());
        user.setPassword(passwordEncoder.encode(command.password()));
        user.setRole("ROLE_USER");

        userRepository.save(user);
    }
}
