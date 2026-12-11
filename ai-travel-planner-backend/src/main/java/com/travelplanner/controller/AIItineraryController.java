package com.travelplanner.controller;

import com.travelplanner.dto.request.GenerateItineraryRequest;
import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.GeneratedItineraryResponse;
import com.travelplanner.service.AIItineraryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai/itineraries")
@Tag(name = "AI Itinerary", description = "Google Gemini-powered personalized itinerary generation")
public class AIItineraryController {

    private final AIItineraryService aiItineraryService;

    public AIItineraryController(AIItineraryService aiItineraryService) {
        this.aiItineraryService = aiItineraryService;
    }

    @PostMapping("/generate")
    @Operation(summary = "Generate a personalized day-wise itinerary using Google Gemini")
    public ResponseEntity<ApiResponse<GeneratedItineraryResponse>> generate(
            @Valid @RequestBody GenerateItineraryRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("Itinerary generated",
                aiItineraryService.generateItinerary(request)));
    }
}
