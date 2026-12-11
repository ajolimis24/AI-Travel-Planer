package com.travelplanner.controller;

import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.DestinationResponse;
import com.travelplanner.service.SavedDestinationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved-destinations")
@Tag(name = "Saved Destinations", description = "Manage user's favourite destinations")
public class SavedDestinationController {

    private final SavedDestinationService savedDestinationService;

    public SavedDestinationController(SavedDestinationService savedDestinationService) {
        this.savedDestinationService = savedDestinationService;
    }

    @GetMapping
    @Operation(summary = "List saved destinations for the authenticated user")
    public ResponseEntity<ApiResponse<List<DestinationResponse>>> getSaved(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Saved destinations loaded",
                savedDestinationService.getSavedDestinations(authentication.getName())));
    }

    @PostMapping("/{destinationId}")
    @Operation(summary = "Save a destination to favourites")
    public ResponseEntity<ApiResponse<DestinationResponse>> save(@PathVariable Long destinationId,
                                                                 Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Destination saved",
                savedDestinationService.saveDestination(destinationId, authentication.getName())));
    }

    @DeleteMapping("/{destinationId}")
    @Operation(summary = "Remove a destination from favourites")
    public ResponseEntity<ApiResponse<Void>> remove(@PathVariable Long destinationId,
                                                    Authentication authentication) {
        savedDestinationService.removeSavedDestination(destinationId, authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("Destination removed from saved places", null));
    }
}
