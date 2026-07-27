package com.amresh.leadflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddNoteRequest {

    @NotBlank
    private String note;
}