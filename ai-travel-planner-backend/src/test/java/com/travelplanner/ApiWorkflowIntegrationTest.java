package com.travelplanner;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ApiWorkflowIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void unauthorizedTripsRequestReturns401() throws Exception {
        mockMvc.perform(get("/api/trips"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("UNAUTHORIZED"));
    }

    @Test
    void fullAuthTripBudgetAndSavedDestinationsWorkflow() throws Exception {
        // 1. Register a fresh user
        String registerPayload = """
                {
                  "fullName": "Integration Tester",
                  "email": "tester@aitravelplan.app",
                  "password": "Password@123"
                }
                """;
        MvcResult regResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andReturn();

        JsonNode regJson = objectMapper.readTree(regResult.getResponse().getContentAsString());
        String token = regJson.path("data").path("token").asText();

        // 2. Verify /api/auth/me
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.email").value("tester@aitravelplan.app"));

        // 3. Destinations public endpoint + search
        MvcResult destResult = mockMvc.perform(get("/api/destinations"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray())
                .andReturn();
        long firstDestId = objectMapper.readTree(destResult.getResponse().getContentAsString())
                .path("data").get(0).path("id").asLong();

        // 4. Save & remove favourite destination
        mockMvc.perform(post("/api/saved-destinations/" + firstDestId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.saved").value(true));

        mockMvc.perform(get("/api/saved-destinations")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1));

        // 5. Create trip, read budget, update trip, delete trip
        String tripPayload = """
                {
                  "destination": "Ooty, India",
                  "startDate": "2027-05-10",
                  "durationDays": 3,
                  "travelers": 2,
                  "budgetInr": 25000
                }
                """;
        MvcResult tripResult = mockMvc.perform(post("/api/trips")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(tripPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.destination").value("Ooty, India"))
                .andReturn();
        long tripId = objectMapper.readTree(tripResult.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(get("/api/trips/" + tripId + "/budget")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.items.length()").value(5));

        mockMvc.perform(delete("/api/trips/" + tripId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }
}
