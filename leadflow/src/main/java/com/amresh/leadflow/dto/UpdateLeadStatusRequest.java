package com.amresh.leadflow.dto;

import com.amresh.leadflow.entity.LeadStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateLeadStatusRequest {

    @NotNull
    private LeadStatus status;
}