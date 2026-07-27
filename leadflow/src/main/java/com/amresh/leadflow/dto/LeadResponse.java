package com.amresh.leadflow.dto;

import com.amresh.leadflow.entity.Lead;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class LeadResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String company;
    private String message;
    private String status;

    private Long assignedToId;
    private String assignedToName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static LeadResponse from(Lead lead) {

        return LeadResponse.builder()
                .id(lead.getId())
                .name(lead.getName())
                .email(lead.getEmail())
                .phone(lead.getPhone())
                .company(lead.getCompany())
                .message(lead.getMessage())
                .status(lead.getStatus().name())
                .assignedToId(
                        lead.getAssignedTo() != null
                                ? lead.getAssignedTo().getId()
                                : null
                )
                .assignedToName(
                        lead.getAssignedTo() != null
                                ? lead.getAssignedTo().getName()
                                : null
                )
                .createdAt(lead.getCreatedAt())
                .updatedAt(lead.getUpdatedAt())
                .build();
    }
}