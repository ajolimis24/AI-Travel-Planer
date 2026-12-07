package com.travelplanner.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Springdoc OpenAPI configuration for Swagger UI documentation.
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI travelPlannerOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("AI Travel Planner API")
                        .version("v1")
                        .description("REST API for AI Travel Planner — itinerary generation, trip management, budgets, and external travel integrations.")
                        .contact(new Contact().name("AI Travel Planner Team")));
    }
}
