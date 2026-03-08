package com.studio.controller;

import com.studio.dto.RosterApplicationRequest;
import com.studio.entity.RosterApplication;
import com.studio.repository.RosterApplicationRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roster-applications")
@RequiredArgsConstructor
public class RosterController {

    private final RosterApplicationRepository rosterApplicationRepository;

    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody RosterApplicationRequest request) {
        RosterApplication app = RosterApplication.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .role(request.getRole())
                .portfolioUrl(request.getPortfolio())
                .experience(request.getExperience())
                .availability(request.getAvailability())
                .build();
        rosterApplicationRepository.save(app);
        return ResponseEntity.ok().build();
    }
}
