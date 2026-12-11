package com.travelplanner.controller;

import com.travelplanner.dto.request.UpdateItineraryItemRequest;
import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.ItineraryDayResponse;
import com.travelplanner.dto.response.ItineraryItemResponse;
import com.travelplanner.service.TripService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Itinerary", description = "View and edit day-wise trip itineraries")
public class ItineraryController {

    private final TripService tripService;

    public ItineraryController(TripService tripService) {
        this.tripService = tripService;
    }

    @GetMapping("/api/trips/{tripId}/itinerary")
    @Operation(summary = "Get day-wise itinerary for a trip")
    public ResponseEntity<ApiResponse<List<ItineraryDayResponse>>> getItinerary(@PathVariable Long tripId,
                                                                                Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Itinerary loaded",
                tripService.getTripItinerary(tripId, authentication.getName())));
    }

    @PutMapping("/api/itinerary-items/{id}")
    @Operation(summary = "Update an itinerary activity item")
    public ResponseEntity<ApiResponse<ItineraryItemResponse>> updateItem(@PathVariable Long id,
                                                                         @Valid @RequestBody UpdateItineraryItemRequest request,
                                                                         Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Activity updated",
                tripService.updateItineraryItem(id, request, authentication.getName())));
    }

    @DeleteMapping("/api/itinerary-items/{id}")
    @Operation(summary = "Delete an itinerary activity item")
    public ResponseEntity<ApiResponse<Void>> deleteItem(@PathVariable Long id,
                                                        Authentication authentication) {
        tripService.deleteItineraryItem(id, authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("Activity deleted", null));
    }
}
