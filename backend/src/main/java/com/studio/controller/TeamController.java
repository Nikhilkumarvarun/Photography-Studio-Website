package com.studio.controller;

import com.studio.dto.TeamMemberDto;
import com.studio.repository.TeamMemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/team")
@RequiredArgsConstructor
public class TeamController {

    private final TeamMemberRepository teamMemberRepository;

    @GetMapping
    public ResponseEntity<List<TeamMemberDto>> list() {
        List<TeamMemberDto> list = teamMemberRepository.findAllByOrderBySortOrderAsc().stream()
                .map(TeamMemberDto::fromEntity)
                .collect(Collectors.toList());
        return ResponseEntity.ok(list);
    }
}
