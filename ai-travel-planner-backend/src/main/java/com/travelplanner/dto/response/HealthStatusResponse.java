package com.travelplanner.dto.response;

import java.util.Map;

/**
 * Health check payload for application, database, and AI integration readiness.
 */
public class HealthStatusResponse {

    private final String status;
    private final String service;
    private final String version;
    private final Map<String, Object> details;

    public HealthStatusResponse(String status, String service, String version, Map<String, Object> details) {
        this.status = status;
        this.service = service;
        this.version = version;
        this.details = details;
    }

    public String getStatus() {
        return status;
    }

    public String getService() {
        return service;
    }

    public String getVersion() {
        return version;
    }

    public Map<String, Object> getDetails() {
        return details;
    }
}
