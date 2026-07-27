package com.amresh.leadflow.controller;

import com.amresh.leadflow.dto.UserResponse;
import com.amresh.leadflow.entity.Role;
import com.amresh.leadflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/members")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserResponse>> getMembers() {

        List<UserResponse> members = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.MEMBER)
                .map(UserResponse::from)
                .toList();

        return ResponseEntity.ok(members);
    }
}