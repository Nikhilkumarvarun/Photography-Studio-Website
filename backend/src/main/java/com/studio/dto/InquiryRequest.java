package com.studio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InquiryRequest {

    @NotBlank(message = "Track is required")
    private String track;

    private String coupleNames;
    private String eventDate;
    private String venue;
    private String weddingPlanner;
    private String vision;

    private String serviceNeeded;
    private String eventDetails;
    private String companyName;

    @NotBlank(message = "Email is required")
    @Email
    private String email;
    private String phone;
}
