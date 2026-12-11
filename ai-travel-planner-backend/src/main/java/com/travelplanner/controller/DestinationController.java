package com.travelplanner.controller;

import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.DestinationResponse;
import com.travelplanner.service.DestinationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/destinations")
@Tag(name = "Destinations", description = "Destination discovery, search, and details")
public class DestinationController {

    private final DestinationService destinationService;

    public DestinationController(DestinationService destinationService) {
        this.destinationService = destinationService;
    }

    @GetMapping
    @Operation(summary = "List all curated destinations")
    public ResponseEntity<ApiResponse<List<DestinationResponse>>> getAll(Authentication authentication) {
        String email = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(ApiResponse.ok("Destinations loaded", destinationService.getAllDestinations(email)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get destination details by id")
    public ResponseEntity<ApiResponse<DestinationResponse>> getById(@PathVariable Long id,
                                                                    Authentication authentication) {
        String email = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(ApiResponse.ok("Destination details loaded", destinationService.getDestinationById(id, email)));
    }

    @GetMapping("/search")
    @Operation(summary = "Search destinations by keyword, category, country, or max budget")
    public ResponseEntity<ApiResponse<List<DestinationResponse>>> search(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) BigDecimal maxBudget,
            Authentication authentication) {
        String email = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(ApiResponse.ok("Search results",
                destinationService.searchDestinations(keyword, category, country, maxBudget, email)));
    }
}
