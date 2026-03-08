package com.studio.dto;

import com.studio.entity.TeamMember;
import lombok.Data;

@Data
public class TeamMemberDto {

    private Long id;
    private String name;
    private String role;
    private String bio;
    private String imageUrl;

    public static TeamMemberDto fromEntity(TeamMember t) {
        TeamMemberDto dto = new TeamMemberDto();
        dto.setId(t.getId());
        dto.setName(t.getName());
        dto.setRole(t.getRole());
        dto.setBio(t.getBio());
        dto.setImageUrl(t.getImageUrl());
        return dto;
    }
}
