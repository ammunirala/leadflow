package com.amresh.leadflow.controller;

import com.amresh.leadflow.dto.CreateLeadRequest;
import com.amresh.leadflow.dto.LeadResponse;
import com.amresh.leadflow.service.LeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/leads")
@RequiredArgsConstructor
public class PublicLeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<LeadResponse> createLead(
            @Valid @RequestBody CreateLeadRequest request
    ) {

        LeadResponse response =
                leadService.createPublicLead(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}