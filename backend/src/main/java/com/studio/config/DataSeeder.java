package com.studio.config;

import com.studio.entity.Media;
import com.studio.entity.MediaCredit;
import com.studio.entity.TeamMember;
import com.studio.repository.MediaRepository;
import com.studio.repository.TeamMemberRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
@Profile("!test")
public class DataSeeder implements CommandLineRunner {

    private final MediaRepository mediaRepository;
    private final TeamMemberRepository teamMemberRepository;

    @Override
    @Transactional
    public void run(String... args) {
        if (mediaRepository.count() > 0) {
            log.debug("Media already seeded, skipping.");
            return;
        }

        String base = "https://images.unsplash.com";
        Media m1 = Media.builder()
                .medium("cinematography")
                .type("image")
                .thumbnailUrl(base + "/photo-1536240478700-b869070f9279?w=800&q=80")
                .fullSizeUrl(base + "/photo-1536240478700-b869070f9279?w=1200&q=80")
                .caption("Wedding Film — Rajasthan")
                .tags(List.of("wedding", "cinematography", "rajasthan"))
                .build();
        m1.getCredits().add(MediaCredit.builder().media(m1).role("Director of Photography").name("Alex Chen").build());
        m1.getCredits().add(MediaCredit.builder().media(m1).role("Editor").name("Maya Roy").build());
        mediaRepository.save(m1);

        Media m2 = Media.builder()
                .medium("fine-art")
                .type("image")
                .thumbnailUrl(base + "/photo-1519741497674-611481863552?w=800&q=80")
                .fullSizeUrl(base + "/photo-1519741497674-611481863552?w=1200&q=80")
                .caption("Portrait — Fine Art")
                .tags(List.of("portrait", "fine-art"))
                .build();
        m2.getCredits().add(MediaCredit.builder().media(m2).role("Lead Photographer").name("Priya Sharma").build());
        mediaRepository.save(m2);

        Media m3 = Media.builder()
                .medium("album-design")
                .type("image")
                .thumbnailUrl(base + "/photo-1522673607200-164d1b6ce486?w=800&q=80")
                .fullSizeUrl(base + "/photo-1522673607200-164d1b6ce486?w=1200&q=80")
                .caption("Album Spread — 50 pages")
                .tags(List.of("album", "design", "luxury"))
                .build();
        m3.getCredits().add(MediaCredit.builder().media(m3).role("Album Designer").name("Rahul Kapoor").build());
        mediaRepository.save(m3);

        Media m4 = Media.builder()
                .medium("cinematography")
                .type("image")
                .thumbnailUrl(base + "/photo-1465495976277-4387d4b0b4c6?w=800&q=80")
                .fullSizeUrl(base + "/photo-1465495976277-4387d4b0b4c6?w=1200&q=80")
                .caption("Reception — Delhi")
                .tags(List.of("wedding", "reception", "delhi"))
                .build();
        m4.getCredits().add(MediaCredit.builder().media(m4).role("Second Shooter").name("Vikram Singh").build());
        m4.getCredits().add(MediaCredit.builder().media(m4).role("Editor").name("Maya Roy").build());
        mediaRepository.save(m4);

        Media m5 = Media.builder()
                .medium("fine-art")
                .type("image")
                .thumbnailUrl(base + "/photo-1606216794074-735e91aa2c92?w=800&q=80")
                .fullSizeUrl(base + "/photo-1606216794074-735e91aa2c92?w=1200&q=80")
                .caption("Bridal Portrait")
                .tags(List.of("bridal", "portrait", "fine-art"))
                .build();
        m5.getCredits().add(MediaCredit.builder().media(m5).role("Lead Photographer").name("Priya Sharma").build());
        mediaRepository.save(m5);

        Media m6 = Media.builder()
                .medium("album-design")
                .type("image")
                .thumbnailUrl(base + "/photo-1516455590571-18256e5bb9ff?w=800&q=80")
                .fullSizeUrl(base + "/photo-1516455590571-18256e5bb9ff?w=1200&q=80")
                .caption("Storybook Album — 80 pages")
                .tags(List.of("album", "design", "storybook"))
                .build();
        m6.getCredits().add(MediaCredit.builder().media(m6).role("Album Designer").name("Rahul Kapoor").build());
        m6.getCredits().add(MediaCredit.builder().media(m6).role("Lead Photographer").name("Priya Sharma").build());
        mediaRepository.save(m6);

        Media m7 = Media.builder()
                .medium("cinematography")
                .type("image")
                .thumbnailUrl(base + "/photo-1537633552985-df8429e8048b?w=800&q=80")
                .fullSizeUrl(base + "/photo-1537633552985-df8429e8048b?w=1200&q=80")
                .caption("Teaser — Goa Destination")
                .tags(List.of("cinematography", "goa", "teaser"))
                .build();
        m7.getCredits().add(MediaCredit.builder().media(m7).role("Director of Photography").name("Alex Chen").build());
        mediaRepository.save(m7);

        Media m8 = Media.builder()
                .medium("fine-art")
                .type("image")
                .thumbnailUrl(base + "/photo-1522673607200-164d1b6ce486?w=800&q=80")
                .fullSizeUrl(base + "/photo-1522673607200-164d1b6ce486?w=1200&q=80")
                .caption("Ceremony — Golden Hour")
                .tags(List.of("ceremony", "fine-art", "golden-hour"))
                .build();
        m8.getCredits().add(MediaCredit.builder().media(m8).role("Lead Photographer").name("Priya Sharma").build());
        m8.getCredits().add(MediaCredit.builder().media(m8).role("Second Shooter").name("Vikram Singh").build());
        mediaRepository.save(m8);

        log.info("Seeded {} media items.", mediaRepository.count());

        if (teamMemberRepository.count() > 0) return;

        teamMemberRepository.save(TeamMember.builder().name("Priya Sharma").role("Lead Photographer").sortOrder(1)
                .bio("Fine art and editorial wedding photography. Ten years of storytelling across India and abroad.")
                .imageUrl(base + "/photo-1494790108377-be9c29b29330?w=600&q=80").build());
        teamMemberRepository.save(TeamMember.builder().name("Alex Chen").role("Director of Photography").sortOrder(2)
                .bio("Cinematography for films and teasers. From concept to final cut.")
                .imageUrl(base + "/photo-1507003211169-0a1dd7228f2d?w=600&q=80").build());
        teamMemberRepository.save(TeamMember.builder().name("Maya Roy").role("Lead Editor").sortOrder(3)
                .bio("Color grading and post-production. Every frame refined for consistency and mood.")
                .imageUrl(base + "/photo-1438761681033-6461ffad8d80?w=600&q=80").build());
        teamMemberRepository.save(TeamMember.builder().name("Rahul Kapoor").role("Album Designer").sortOrder(4)
                .bio("Album architecture and design. Heirloom books that tell your story.")
                .imageUrl(base + "/photo-1472099645785-5658abf4ff4e?w=600&q=80").build());
        teamMemberRepository.save(TeamMember.builder().name("Vikram Singh").role("Second Shooter & Associate").sortOrder(5)
                .bio("Coverage and overflow. Seamless second-shooting for large events.")
                .imageUrl(base + "/photo-1500648767791-00dcc994a43e?w=600&q=80").build());

        log.info("Seeded {} team members.", teamMemberRepository.count());
    }
}
