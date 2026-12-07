package com.travelplanner.dto.response;

import java.time.Instant;

/**
 * Standard REST API error envelope.
 */
public class ApiErrorResponse {

    private final boolean success;
    private final String message;
    private final String errorCode;
    private final Instant timestamp;

    public ApiErrorResponse(String message, String errorCode) {
        this.success = false;
        this.message = message;
        this.errorCode = errorCode;
        this.timestamp = Instant.now();
    }

    public boolean isSuccess() {
        return success;
    }

    public String getMessage() {
        return message;
    }

    public String getErrorCode() {
        return errorCode;
    }

    public Instant getTimestamp() {
        return timestamp;
    }
}
