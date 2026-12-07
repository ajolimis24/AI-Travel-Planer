package com.travelplanner.controller;

import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.HealthStatusResponse;
import com.travelplanner.service.HealthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Health-check endpoints for verifying Phase 1 foundation, database connectivity, and AI readiness.
 */
@RestController
@RequestMapping("/api/v1/health")
@Tag(name = "Health", description = "System, database, and Gemini AI readiness checks")
public class HealthController {

    private final HealthService healthService;

    public HealthController(HealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping
    @Operation(summary = "Overall service health check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getHealth() {
        return ResponseEntity.ok(ApiResponse.ok("Service is running", healthService.getApplicationHealth()));
    }

    @GetMapping("/db")
    @Operation(summary = "Database connectivity health check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getDatabaseHealth() {
        return ResponseEntity.ok(ApiResponse.ok("Database health checked", healthService.getDatabaseHealth()));
    }

    @GetMapping("/ai")
    @Operation(summary = "Google Gemini AI configuration readiness check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getAiHealth() {
        return ResponseEntity.ok(ApiResponse.ok("AI integration status checked", healthService.getAiHealth()));
    }
}
