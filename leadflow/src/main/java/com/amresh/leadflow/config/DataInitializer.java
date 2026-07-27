package com.amresh.leadflow.config;

import com.amresh.leadflow.entity.Role;
import com.amresh.leadflow.entity.User;
import com.amresh.leadflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (!userRepository.existsByEmail("admin@leadflow.com")) {

            User admin = User.builder()
                    .name("LeadFlow Admin")
                    .email("admin@leadflow.com")
                    .password(passwordEncoder.encode("Admin@123"))
                    .role(Role.ADMIN)
                    .build();

            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("member@leadflow.com")) {

            User member = User.builder()
                    .name("Sales Member")
                    .email("member@leadflow.com")
                    .password(passwordEncoder.encode("Member@123"))
                    .role(Role.MEMBER)
                    .build();

            userRepository.save(member);
        }
    }
}