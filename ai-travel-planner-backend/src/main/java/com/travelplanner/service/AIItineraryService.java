package com.travelplanner.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.travelplanner.config.GeminiConfig;
import com.travelplanner.dto.request.GenerateItineraryRequest;
import com.travelplanner.dto.response.GeneratedItineraryResponse;
import com.travelplanner.exception.ServiceUnavailableException;
import com.travelplanner.integration.GeminiClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AIItineraryService {

    private static final Logger log = LoggerFactory.getLogger(AIItineraryService.class);

    private final GeminiConfig geminiConfig;
    private final GeminiClient geminiClient;
    private final ObjectMapper objectMapper;

    public AIItineraryService(GeminiConfig geminiConfig, GeminiClient geminiClient, ObjectMapper objectMapper) {
        this.geminiConfig = geminiConfig;
        this.geminiClient = geminiClient;
        this.objectMapper = objectMapper;
    }

    public GeneratedItineraryResponse generateItinerary(GenerateItineraryRequest req) {
        if (!geminiConfig.isConfigured()) {
            throw new ServiceUnavailableException(
                    "Google Gemini API key is not configured. Set GEMINI_API_KEY in the backend environment to generate AI itineraries.");
        }

        String prompt = buildPrompt(req);
        String rawResponse;
        try {
            rawResponse = geminiClient.generateText(prompt);
        } catch (Exception ex) {
            log.error("Gemini generation failed", ex);
            throw new ServiceUnavailableException("AI itinerary service is currently unavailable. Please try again shortly.");
        }

        String cleanedJson = stripMarkdownFences(rawResponse);
        try {
            GeneratedItineraryResponse parsed = objectMapper.readValue(cleanedJson, GeneratedItineraryResponse.class);
            if (parsed.getDays() == null || parsed.getDays().isEmpty()) {
                throw new ServiceUnavailableException("AI returned an incomplete itinerary. Please try generating again.");
            }
            if (parsed.getDisclaimer() == null || parsed.getDisclaimer().isBlank()) {
                parsed.setDisclaimer("All prices, timings, and availability are AI-generated suggestions and estimates, not live confirmed bookings.");
            }
            return parsed;
        } catch (ServiceUnavailableException ex) {
            throw ex;
        } catch (Exception ex) {
            log.error("Failed to parse Gemini JSON response: {}", ex.getMessage());
            throw new ServiceUnavailableException("AI returned an unreadable response format. Please try again.");
        }
    }

    private String buildPrompt(GenerateItineraryRequest req) {
        String interests = (req.getInterests() != null && !req.getInterests().isEmpty())
                ? String.join(", ", req.getInterests())
                : "General sightseeing, Culture, Food";
        String origin = (req.getStartingLocation() != null && !req.getStartingLocation().isBlank())
                ? req.getStartingLocation()
                : "Not specified";
        String notes = (req.getAdditionalPreferences() != null && !req.getAdditionalPreferences().isBlank())
                ? req.getAdditionalPreferences()
                : "None";

        return """
                You are an expert luxury travel planner. Return ONLY valid raw JSON (no markdown, no code fences, no commentary) matching this exact schema:
                {
                  "tripTitle": "string",
                  "destination": "string",
                  "duration": number,
                  "currency": "string",
                  "estimatedBudget": number,
                  "overview": "string",
                  "days": [
                    {
                      "day": number,
                      "date": "YYYY-MM-DD",
                      "theme": "string",
                      "activities": [
                        {
                          "time": "Morning | Afternoon | Evening",
                          "activity": "string",
                          "description": "string",
                          "location": "string",
                          "estimatedCost": number
                        }
                      ]
                    }
                  ],
                  "budgetBreakdown": {
                    "transportation": number,
                    "accommodation": number,
                    "food": number,
                    "activities": number,
                    "miscellaneous": number
                  },
                  "travelTips": ["string"]
                }

                Constraints:
                - Destination: %s
                - Starting Location: %s
                - Start Date: %s
                - Duration (days): %d
                - Travelers: %d
                - Target Budget: %s %s
                - Travel Pace: %s
                - Interests: %s
                - Additional Preferences: %s
                - Include Morning, Afternoon, and Evening activities for each of the %d days.
                - Present all costs as estimates only; never claim live availability or confirmed bookings.
                """.formatted(
                req.getDestination(),
                origin,
                req.getStartDate(),
                req.getDuration(),
                req.getTravelers(),
                req.getBudget(),
                req.getCurrency() != null ? req.getCurrency() : "INR",
                req.getTravelPace() != null ? req.getTravelPace() : "MODERATE",
                interests,
                notes,
                req.getDuration()
        );
    }

    private String stripMarkdownFences(String raw) {
        if (raw == null) return "";
        String trimmed = raw.trim();
        if (trimmed.startsWith("```")) {
            int firstNewline = trimmed.indexOf('\n');
            if (firstNewline > -1) {
                trimmed = trimmed.substring(firstNewline + 1);
            }
            if (trimmed.endsWith("```")) {
                trimmed = trimmed.substring(0, trimmed.length() - 3);
            }
        }
        return trimmed.trim();
    }
}
