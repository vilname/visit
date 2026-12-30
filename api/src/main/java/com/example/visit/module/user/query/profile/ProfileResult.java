package com.example.visit.module.user.query.profile;

import com.example.visit.entity.Role;
import com.example.visit.entity.User;
import com.example.visit.util.constant.Constant;
import com.example.visit.util.helper.DateHelper;

import java.util.List;
import java.util.stream.Stream;

public class ProfileResult{
    public Long id;
    public String email;
    public String firstName;
    public String lastName;
    public List<String> roles;
    public boolean isActive;
    public String created;

    public ProfileResult(User user) {
        this.id = user.getId();
        this.email = user.getEmail();
        this.firstName = user.getFirstName();
        this.lastName = user.getLastName();

        this.roles = Stream.concat(
                user.getRoles().stream().map(Role::getRole),
                Stream.of(Constant.DEFAULT_ROLE)
        ).toList();

        this.isActive = user.isEnabled();
        this.created = DateHelper.formatInstant(user.getCreatedAt());
    }
}
