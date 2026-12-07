package com.travelplanner.service;

import com.travelplanner.dto.response.HealthStatusResponse;
import com.travelplanner.integration.GeminiClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Service responsible for verifying application, database, and AI integration health.
 */
@Service
public class HealthService {

    private final DataSource dataSource;
    private final GeminiClient geminiClient;
    private final String appName;

    public HealthService(
            DataSource dataSource,
            GeminiClient geminiClient,
            @Value("${spring.application.name:ai-travel-planner-backend}") String appName) {
        this.dataSource = dataSource;
        this.geminiClient = geminiClient;
        this.appName = appName;
    }

    public HealthStatusResponse getApplicationHealth() {
        Map<String, Object> details = new LinkedHashMap<>();
        details.put("javaVersion", System.getProperty("java.version"));
        details.put("database", checkDatabaseDetails());
        details.put("ai", geminiClient.getModelStatus());

        return new HealthStatusResponse("UP", appName, "0.1.0-SNAPSHOT", details);
    }

    public HealthStatusResponse getDatabaseHealth() {
        Map<String, Object> dbDetails = checkDatabaseDetails();
        String status = Boolean.TRUE.equals(dbDetails.get("connected")) ? "UP" : "DOWN";
        return new HealthStatusResponse(status, appName, "0.1.0-SNAPSHOT", dbDetails);
    }

    public HealthStatusResponse getAiHealth() {
        Map<String, Object> aiDetails = geminiClient.getModelStatus();
        String status = Boolean.TRUE.equals(aiDetails.get("configured")) ? "READY" : "NOT_CONFIGURED";
        return new HealthStatusResponse(status, appName, "0.1.0-SNAPSHOT", aiDetails);
    }

    private Map<String, Object> checkDatabaseDetails() {
        Map<String, Object> db = new LinkedHashMap<>();
        try (Connection connection = dataSource.getConnection()) {
            boolean valid = connection.isValid(2);
            DatabaseMetaData meta = connection.getMetaData();
            db.put("connected", valid);
            db.put("product", meta.getDatabaseProductName());
            db.put("version", meta.getDatabaseProductVersion());
        } catch (Exception ex) {
            db.put("connected", false);
            db.put("error", ex.getClass().getSimpleName());
        }
        return db;
    }
}
