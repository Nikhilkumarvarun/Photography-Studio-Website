package com.studio.dto;

import com.studio.entity.Media;
import com.studio.entity.MediaCredit;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
public class MediaDto {

    private Long id;
    private String medium;
    private String type;
    private String thumbnailUrl;
    private String fullSizeUrl;
    private String caption;
    private List<String> tags;
    private List<CreditDto> credits;

    @Data
    public static class CreditDto {
        private String role;
        private String name;
    }

    public static MediaDto fromEntity(Media m) {
        MediaDto dto = new MediaDto();
        dto.setId(m.getId());
        dto.setMedium(m.getMedium());
        dto.setType(m.getType());
        dto.setThumbnailUrl(m.getThumbnailUrl());
        dto.setFullSizeUrl(m.getFullSizeUrl());
        dto.setCaption(m.getCaption());
        dto.setTags(m.getTags());
        if (m.getCredits() != null) {
            dto.setCredits(m.getCredits().stream()
                    .map(c -> {
                        CreditDto cd = new CreditDto();
                        cd.setRole(c.getRole());
                        cd.setName(c.getName());
                        return cd;
                    })
                    .collect(Collectors.toList()));
        }
        return dto;
    }
}
