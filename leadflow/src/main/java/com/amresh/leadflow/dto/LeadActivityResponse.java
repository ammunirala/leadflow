package com.amresh.leadflow.dto;

import com.amresh.leadflow.entity.LeadActivity;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class LeadActivityResponse {

    private Long id;
    private String action;
    private String details;
    private String performedBy;
    private LocalDateTime createdAt;

    public static LeadActivityResponse from(LeadActivity activity) {

        return LeadActivityResponse.builder()
                .id(activity.getId())
                .action(activity.getAction())
                .details(activity.getDetails())
                .performedBy(
                        activity.getPerformedBy() != null
                                ? activity.getPerformedBy().getName()
                                : "SYSTEM"
                )
                .createdAt(activity.getCreatedAt())
                .build();
    }
}