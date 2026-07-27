package com.amresh.leadflow.controller;

import com.amresh.leadflow.dto.*;
import com.amresh.leadflow.entity.LeadStatus;
import com.amresh.leadflow.entity.User;
import com.amresh.leadflow.repository.UserRepository;
import com.amresh.leadflow.service.LeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<Page<LeadResponse>> getLeads(
            @RequestParam(required = false) LeadStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.getLeads(
                        status,
                        page,
                        size,
                        user
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeadResponse> getLead(
            @PathVariable Long id,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.getLead(id, user)
        );
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LeadResponse> assignLead(
            @PathVariable Long id,
            @Valid @RequestBody AssignLeadRequest request,
            Authentication authentication
    ) {

        User admin = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.assignLead(
                        id,
                        request.getUserId(),
                        admin
                )
        );
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','MEMBER')")
    public ResponseEntity<LeadResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLeadStatusRequest request,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.updateStatus(
                        id,
                        request.getStatus(),
                        user
                )
        );
    }

    @PostMapping("/{id}/notes")
    @PreAuthorize("hasAnyRole('ADMIN','MEMBER')")
    public ResponseEntity<LeadNoteResponse> addNote(
            @PathVariable Long id,
            @Valid @RequestBody AddNoteRequest request,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.addNote(
                        id,
                        request.getNote(),
                        user
                )
        );
    }

    @GetMapping("/{id}/notes")
    public ResponseEntity<List<LeadNoteResponse>> getNotes(
            @PathVariable Long id,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.getNotes(id, user)
        );
    }

    @GetMapping("/{id}/activities")
    public ResponseEntity<List<LeadActivityResponse>> getActivities(
            @PathVariable Long id,
            Authentication authentication
    ) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                leadService.getActivities(id, user)
        );
    }

    private User getCurrentUser(Authentication authentication) {

        return userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}