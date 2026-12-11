package com.travelplanner.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;

public class UpdateItineraryItemRequest {

    @NotBlank(message = "Time block is required")
    private String timeBlock;

    @NotBlank(message = "Activity title is required")
    private String title;

    private String description;
    private String location;

    @DecimalMin(value = "0", message = "Estimated cost cannot be negative")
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
