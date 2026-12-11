package com.travelplanner.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class TripResponse {

    private final Long id;
    private final String title;
    private final String destination;
    private final String startingLocation;
    private final LocalDate startDate;
    private final Integer durationDays;
    private final Integer travelers;
    private final BigDecimal budgetInr;
    private final String currency;
    private final String travelPace;
    private final List<String> interests;
    private final String status;
    private final String image;
    private final String overview;
    private final List<String> travelTips;

    public TripResponse(Long id, String title, String destination, String startingLocation,
                        LocalDate startDate, Integer durationDays, Integer travelers,
                        BigDecimal budgetInr, String currency, String travelPace, List<String> interests,
                        String status, String image, String overview, List<String> travelTips) {
        this.id = id;
        this.title = title;
        this.destination = destination;
        this.startingLocation = startingLocation;
        this.startDate = startDate;
        this.durationDays = durationDays;
        this.travelers = travelers;
        this.budgetInr = budgetInr;
        this.currency = currency;
        this.travelPace = travelPace;
        this.interests = interests;
        this.status = status;
        this.image = image;
        this.overview = overview;
        this.travelTips = travelTips;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDestination() { return destination; }
    public String getStartingLocation() { return startingLocation; }
    public LocalDate getStartDate() { return startDate; }
    public Integer getDurationDays() { return durationDays; }
    public Integer getTravelers() { return travelers; }
    public BigDecimal getBudgetInr() { return budgetInr; }
    public String getCurrency() { return currency; }
    public String getTravelPace() { return travelPace; }
    public List<String> getInterests() { return interests; }
    public String getStatus() { return status; }
    public String getImage() { return image; }
    public String getOverview() { return overview; }
    public List<String> getTravelTips() { return travelTips; }
}
