package com.travelplanner.controller;

import com.travelplanner.dto.request.CreateTripRequest;
import com.travelplanner.dto.request.UpdateTripRequest;
import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.TripResponse;
import com.travelplanner.service.TripService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
@Tag(name = "Trips", description = "Create, view, update, and delete user trips")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    @PostMapping
    @Operation(summary = "Create a new trip (optionally with full itinerary and budget breakdown)")
    public ResponseEntity<ApiResponse<TripResponse>> create(@Valid @RequestBody CreateTripRequest request,
                                                            Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Trip created successfully",
                        tripService.createTrip(request, authentication.getName())));
    }

    @GetMapping
    @Operation(summary = "List all trips belonging to the authenticated user")
    public ResponseEntity<ApiResponse<List<TripResponse>>> getAll(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Trips loaded",
                tripService.getUserTrips(authentication.getName())));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get trip details by id")
    public ResponseEntity<ApiResponse<TripResponse>> getById(@PathVariable Long id,
                                                             Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Trip details loaded",
                tripService.getTripById(id, authentication.getName())));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing trip")
    public ResponseEntity<ApiResponse<TripResponse>> update(@PathVariable Long id,
                                                            @Valid @RequestBody UpdateTripRequest request,
                                                            Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Trip updated successfully",
                tripService.updateTrip(id, request, authentication.getName())));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a trip")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                    Authentication authentication) {
        tripService.deleteTrip(id, authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("Trip deleted successfully", null));
    }
}
