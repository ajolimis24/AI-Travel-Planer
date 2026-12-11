package com.travelplanner.repository;

import com.travelplanner.entity.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface DestinationRepository extends JpaRepository<Destination, Long> {

    List<Destination> findByPopularTrueOrderByIdAsc();

    @Query("""
            SELECT d FROM Destination d
            WHERE (:keyword IS NULL OR LOWER(d.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
                   OR LOWER(d.country) LIKE LOWER(CONCAT('%', :keyword, '%'))
                   OR LOWER(d.category) LIKE LOWER(CONCAT('%', :keyword, '%')))
              AND (:category IS NULL OR LOWER(d.category) = LOWER(:category))
              AND (:country IS NULL OR LOWER(d.country) = LOWER(:country))
              AND (:maxBudget IS NULL OR d.startingBudgetInr <= :maxBudget)
            ORDER BY d.popular DESC, d.id ASC
            """)
    List<Destination> searchDestinations(
            @Param("keyword") String keyword,
            @Param("category") String category,
            @Param("country") String country,
            @Param("maxBudget") BigDecimal maxBudget
    );
}
