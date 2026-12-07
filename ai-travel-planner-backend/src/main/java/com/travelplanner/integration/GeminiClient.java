package com.travelplanner.integration;

import com.travelplanner.config.GeminiConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Encapsulates communication with the Google Gemini model via Spring AI ChatClient.
 */
@Component
public class GeminiClient {

    private static final Logger log = LoggerFactory.getLogger(GeminiClient.class);

    private final GeminiConfig geminiConfig;
    private final ChatClient chatClient;

    public GeminiClient(GeminiConfig geminiConfig, ObjectProvider<ChatClient.Builder> chatClientBuilderProvider) {
        this.geminiConfig = geminiConfig;
        ChatClient.Builder builder = chatClientBuilderProvider.getIfAvailable();
        this.chatClient = builder != null ? builder.build() : null;
    }

    public Map<String, Object> getModelStatus() {
        Map<String, Object> status = new LinkedHashMap<>();
        status.put("provider", "Google Gemini (Spring AI GenAI)");
        status.put("model", geminiConfig.getModel());
        status.put("configured", geminiConfig.isConfigured());
        status.put("clientReady", chatClient != null);
        return status;
    }

    public String generateText(String prompt) {
        if (!geminiConfig.isConfigured() || chatClient == null) {
            throw new IllegalStateException("Gemini API key is not configured. Set GEMINI_API_KEY environment variable.");
        }
        try {
            return chatClient.prompt()
                    .user(prompt)
                    .call()
                    .content();
        } catch (Exception ex) {
            log.error("Gemini API call failed: {}", ex.getMessage());
            throw new RuntimeException("Unable to communicate with Google Gemini service", ex);
        }
    }
}
