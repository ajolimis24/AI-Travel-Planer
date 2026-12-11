package com.travelplanner.repository;

import com.travelplanner.entity.BudgetItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BudgetItemRepository extends JpaRepository<BudgetItem, Long> {
    List<BudgetItem> findByTripIdOrderByIdAsc(Long tripId);
}
