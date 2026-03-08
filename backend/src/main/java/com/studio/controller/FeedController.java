package com.studio.controller;

import com.studio.dto.MediaDto;
import com.studio.entity.Media;
import com.studio.repository.MediaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/feed")
@RequiredArgsConstructor
public class FeedController {

    private final MediaRepository mediaRepository;

    @GetMapping
    public ResponseEntity<List<MediaDto>> getFeed(
            @RequestParam(required = false) String medium
    ) {
        List<Media> list = medium == null || medium.isEmpty() || "all".equals(medium)
                ? mediaRepository.findAllWithCredits()
                : mediaRepository.findByMediumWithCredits(medium);
        List<MediaDto> dtos = list.stream().map(MediaDto::fromEntity).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MediaDto> getById(@PathVariable Long id) {
        Optional<Media> opt = mediaRepository.findById(id);
        return opt.map(m -> ResponseEntity.ok(MediaDto.fromEntity(m)))
                .orElse(ResponseEntity.notFound().build());
    }
}
