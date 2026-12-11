package com.travelplanner.dto.response;

import java.math.BigDecimal;

public class ItineraryItemResponse {

    private final Long id;
    private final String timeBlock;
    private final String title;
    private final String description;
    private final String location;
    private final BigDecimal estimatedCost;

    public ItineraryItemResponse(Long id, String timeBlock, String title, String description,
                                 String location, BigDecimal estimatedCost) {
        this.id = id;
        this.timeBlock = timeBlock;
        this.title = title;
        this.description = description;
        this.location = location;
        this.estimatedCost = estimatedCost;
    }

    public Long getId() { return id; }
    public String getTimeBlock() { return timeBlock; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getLocation() { return location; }
    public BigDecimal getEstimatedCost() { return estimatedCost; }
}
