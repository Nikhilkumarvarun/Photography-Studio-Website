package com.studio.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "inquiries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** client | industry */
    @NotBlank
    @Column(nullable = false, length = 20)
    private String track;

    // B2C (luxury client)
    private String coupleNames;
    private String eventDate;
    private String venue;
    private String weddingPlanner;
    @Column(columnDefinition = "TEXT")
    private String vision;

    // B2B (industry)
    private String serviceNeeded;
    @Column(columnDefinition = "TEXT")
    private String eventDetails;
    private String companyName;

    // Common
    @NotBlank
    @Email
    @Column(nullable = false)
    private String email;
    private String phone;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @PrePersist
    void prePersist() {
        if (this.createdAt == null) this.createdAt = Instant.now();
    }
}
