package com.travelplanner.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class CreateTripRequest {

    private String title;

    @NotBlank(message = "Destination is required")
    @Size(max = 150)
    private String destination;

    @Size(max = 120)
    private String startingLocation;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be at least 1 day")
    @Max(value = 60, message = "Duration cannot exceed 60 days")
    private Integer durationDays;

    @NotNull(message = "Travelers count is required")
    @Min(value = 1, message = "At least 1 traveler is required")
    @Max(value = 20, message = "Travelers cannot exceed 20")
    private Integer travelers;

    @NotNull(message = "Budget is required")
    @DecimalMin(value = "1000", message = "Budget must be at least 1000")
    private BigDecimal budgetInr;

    private String currency = "INR";
    private String travelPace;
    private List<String> interests;
    private String status;
    private String imageUrl;
    private String overview;
    private List<String> travelTips;
    private List<DayInput> days;
    private Map<String, BigDecimal> budgetBreakdown;

    public static class DayInput {
        private Integer dayNumber;
        private LocalDate date;
        private String theme;
        private List<ItemInput> items;

        public Integer getDayNumber() { return dayNumber; }
        public void setDayNumber(Integer dayNumber) { this.dayNumber = dayNumber; }
        public LocalDate getDate() { return date; }
        public void setDate(LocalDate date) { this.date = date; }
        public String getTheme() { return theme; }
        public void setTheme(String theme) { this.theme = theme; }
        public List<ItemInput> getItems() { return items; }
        public void setItems(List<ItemInput> items) { this.items = items; }
    }

    public static class ItemInput {
        private String timeBlock;
        private String title;
        private String description;
        private String location;
        private BigDecimal estimatedCost;

        public String getTimeBlock() { return timeBlock; }
        public void setTimeBlock(String timeBlock) { this.timeBlock = timeBlock; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public BigDecimal getEstimatedCost() { return estimatedCost; }
        public void setEstimatedCost(BigDecimal estimatedCost) { this.estimatedCost = estimatedCost; }
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public String getStartingLocation() { return startingLocation; }
    public void setStartingLocation(String startingLocation) { this.startingLocation = startingLocation; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public Integer getDurationDays() { return durationDays; }
    public void setDurationDays(Integer durationDays) { this.durationDays = durationDays; }
    public Integer getTravelers() { return travelers; }
    public void setTravelers(Integer travelers) { this.travelers = travelers; }
    public BigDecimal getBudgetInr() { return budgetInr; }
    public void setBudgetInr(BigDecimal budgetInr) { this.budgetInr = budgetInr; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public String getTravelPace() { return travelPace; }
    public void setTravelPace(String travelPace) { this.travelPace = travelPace; }
    public List<String> getInterests() { return interests; }
    public void setInterests(List<String> interests) { this.interests = interests; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getOverview() { return overview; }
    public void setOverview(String overview) { this.overview = overview; }
    public List<String> getTravelTips() { return travelTips; }
    public void setTravelTips(List<String> travelTips) { this.travelTips = travelTips; }
    public List<DayInput> getDays() { return days; }
    public void setDays(List<DayInput> days) { this.days = days; }
    public Map<String, BigDecimal> getBudgetBreakdown() { return budgetBreakdown; }
    public void setBudgetBreakdown(Map<String, BigDecimal> budgetBreakdown) { this.budgetBreakdown = budgetBreakdown; }
}
