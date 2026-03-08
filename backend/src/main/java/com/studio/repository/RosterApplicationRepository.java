package com.studio.repository;

import com.studio.entity.RosterApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RosterApplicationRepository extends JpaRepository<RosterApplication, Long> {

    List<RosterApplication> findAllByOrderByCreatedAtDesc();
}
