package com.travelplanner.controller;

import com.travelplanner.dto.response.ApiResponse;
import com.travelplanner.dto.response.HealthStatusResponse;
import com.travelplanner.service.HealthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Health-check endpoints for verifying Stage 1 foundation, database connectivity, and AI readiness.
 */
@RestController
@Tag(name = "Health", description = "System, database, and Gemini AI readiness checks")
public class HealthController {

    private final HealthService healthService;

    public HealthController(HealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping("/api/health")
    @Operation(summary = "Simple application health check")
    public ResponseEntity<Map<String, String>> getSimpleHealth() {
        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "application", "AI Travel Plan"
        ));
    }

    @GetMapping("/api/v1/health")
    @Operation(summary = "Overall service health check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getHealth() {
        return ResponseEntity.ok(ApiResponse.ok("Service is running", healthService.getApplicationHealth()));
    }

    @GetMapping("/api/v1/health/db")
    @Operation(summary = "Database connectivity health check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getDatabaseHealth() {
        return ResponseEntity.ok(ApiResponse.ok("Database health checked", healthService.getDatabaseHealth()));
    }

    @GetMapping("/api/v1/health/ai")
    @Operation(summary = "Google Gemini AI configuration readiness check")
    public ResponseEntity<ApiResponse<HealthStatusResponse>> getAiHealth() {
        return ResponseEntity.ok(ApiResponse.ok("AI integration status checked", healthService.getAiHealth()));
    }
}
