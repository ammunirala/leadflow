package com.amresh.leadflow.dto;

import com.amresh.leadflow.entity.LeadNote;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class LeadNoteResponse {

    private Long id;
    private String note;
    private String createdBy;
    private LocalDateTime createdAt;

    public static LeadNoteResponse from(LeadNote note) {
        return LeadNoteResponse.builder()
                .id(note.getId())
                .note(note.getNote())
                .createdBy(note.getCreatedBy().getName())
                .createdAt(note.getCreatedAt())
                .build();
    }
}