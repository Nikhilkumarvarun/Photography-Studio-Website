package com.studio.controller;

import com.studio.dto.InquiryRequest;
import com.studio.entity.Inquiry;
import com.studio.repository.InquiryRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class InquiryController {

    private final InquiryRepository inquiryRepository;

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody InquiryRequest request) {
        Inquiry inquiry = Inquiry.builder()
                .track(request.getTrack())
                .coupleNames(request.getCoupleNames())
                .eventDate(request.getEventDate())
                .venue(request.getVenue())
                .weddingPlanner(request.getWeddingPlanner())
                .vision(request.getVision())
                .serviceNeeded(request.getServiceNeeded())
                .eventDetails(request.getEventDetails())
                .companyName(request.getCompanyName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .build();
        inquiryRepository.save(inquiry);
        return ResponseEntity.ok().build();
    }
}
