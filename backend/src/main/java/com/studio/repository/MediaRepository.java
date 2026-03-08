package com.studio.repository;

import com.studio.entity.Media;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MediaRepository extends JpaRepository<Media, Long> {

    @Query("SELECT m FROM Media m LEFT JOIN FETCH m.credits WHERE m.medium = :medium ORDER BY m.id DESC")
    List<Media> findByMediumWithCredits(@Param("medium") String medium);

    @Query("SELECT m FROM Media m LEFT JOIN FETCH m.credits ORDER BY m.id DESC")
    List<Media> findAllWithCredits();
}
