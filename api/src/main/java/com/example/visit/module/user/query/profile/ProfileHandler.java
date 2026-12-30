package com.example.visit.module.user.query.profile;

import com.example.visit.entity.User;
import com.example.visit.module.user.repository.UserRepository;
import com.example.visit.util.constant.ErrorMessage;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class ProfileHandler {

    private final UserRepository userRepository;

    public ProfileHandler(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public ProfileResult handler(Authentication authentication) {
        String email = (String) authentication.getPrincipal();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException(ErrorMessage.USER_NOT_FOUND));

        return new ProfileResult(user);
    }
}
