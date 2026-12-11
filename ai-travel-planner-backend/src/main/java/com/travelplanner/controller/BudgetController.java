package com.travelplanner.controller;

import com.travelplanner.dto.request.UpdateBudgetRequest;
import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.BudgetSummaryResponse;
import com.travelplanner.service.TripService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/trips/{tripId}/budget")
@Tag(name = "Budget", description = "Trip budget breakdown and expense tracking")
public class BudgetController {

    private final TripService tripService;

    public BudgetController(TripService tripService) {
        this.tripService = tripService;
    }

    @GetMapping
    @Operation(summary = "Get budget summary and category breakdown for a trip")
    public ResponseEntity<ApiResponse<BudgetSummaryResponse>> getBudget(@PathVariable Long tripId,
                                                                        Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Budget loaded",
                tripService.getTripBudget(tripId, authentication.getName())));
    }

    @PutMapping
    @Operation(summary = "Update estimated and actual budget items for a trip")
    public ResponseEntity<ApiResponse<BudgetSummaryResponse>> updateBudget(@PathVariable Long tripId,
                                                                           @Valid @RequestBody UpdateBudgetRequest request,
                                                                           Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Budget updated",
                tripService.updateTripBudget(tripId, request, authentication.getName())));
    }
}
