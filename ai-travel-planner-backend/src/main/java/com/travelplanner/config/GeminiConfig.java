package com.travelplanner.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

/**
 * Holds Google Gemini configuration properties injected from environment variables.
 */
@Configuration
public class GeminiConfig {

    private final String apiKey;
    private final String model;

    public GeminiConfig(
            @Value("${spring.ai.google.genai.api-key:not-configured}") String apiKey,
            @Value("${spring.ai.google.genai.chat.options.model:gemini-2.5-flash}") String model) {
        this.apiKey = apiKey;
        this.model = model;
    }

    public boolean isConfigured() {
        return apiKey != null
                && !apiKey.isBlank()
                && !"not-configured".equals(apiKey)
                && !"your_gemini_api_key_here".equals(apiKey);
    }

    public String getModel() {
        return model;
    }
}
