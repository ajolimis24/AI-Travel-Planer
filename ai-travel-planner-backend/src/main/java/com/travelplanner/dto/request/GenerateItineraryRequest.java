package com.travelplanner.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class GenerateItineraryRequest {

    @NotBlank(message = "Destination is required")
    private String destination;

    private String startingLocation;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be at least 1 day")
    @Max(value = 30, message = "Duration cannot exceed 30 days")
    private Integer duration;

    @NotNull(message = "Number of travelers is required")
    @Min(value = 1, message = "At least 1 traveler is required")
    @Max(value = 20, message = "Travelers cannot exceed 20")
    private Integer travelers;

    @NotNull(message = "Budget is required")
    @DecimalMin(value = "1000", message = "Budget must be at least 1000")
    private BigDecimal budget;

    private String currency = "INR";
    private List<String> interests;
    private String travelPace = "MODERATE";
    private String additionalPreferences;

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public String getStartingLocation() { return startingLocation; }
    public void setStartingLocation(String startingLocation) { this.startingLocation = startingLocation; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }
    public Integer getTravelers() { return travelers; }
    public void setTravelers(Integer travelers) { this.travelers = travelers; }
    public BigDecimal getBudget() { return budget; }
    public void setBudget(BigDecimal budget) { this.budget = budget; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public List<String> getInterests() { return interests; }
    public void setInterests(List<String> interests) { this.interests = interests; }
    public String getTravelPace() { return travelPace; }
    public void setTravelPace(String travelPace) { this.travelPace = travelPace; }
    public String getAdditionalPreferences() { return additionalPreferences; }
    public void setAdditionalPreferences(String additionalPreferences) { this.additionalPreferences = additionalPreferences; }
}
