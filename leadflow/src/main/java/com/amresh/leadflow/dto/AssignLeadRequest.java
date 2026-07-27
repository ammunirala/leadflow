package com.amresh.leadflow.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AssignLeadRequest {

    @NotNull
    private Long userId;
}