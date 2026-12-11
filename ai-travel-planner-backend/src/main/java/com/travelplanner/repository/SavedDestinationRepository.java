package com.travelplanner.repository;

import com.travelplanner.entity.SavedDestination;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SavedDestinationRepository extends JpaRepository<SavedDestination, Long> {
    List<SavedDestination> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<SavedDestination> findByUserIdAndDestinationId(Long userId, Long destinationId);
    boolean existsByUserIdAndDestinationId(Long userId, Long destinationId);
    void deleteByUserIdAndDestinationId(Long userId, Long destinationId);
}
