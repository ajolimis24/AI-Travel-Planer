package com.travelplanner.dto.response;

import java.time.LocalDate;
import java.util.List;

public class ItineraryDayResponse {

    private final Long id;
    private final Integer dayNumber;
    private final LocalDate date;
    private final String theme;
    private final List<ItineraryItemResponse> items;

    public ItineraryDayResponse(Long id, Integer dayNumber, LocalDate date, String theme,
                                List<ItineraryItemResponse> items) {
        this.id = id;
        this.dayNumber = dayNumber;
        this.date = date;
        this.theme = theme;
        this.items = items;
    }

    public Long getId() { return id; }
    public Integer getDayNumber() { return dayNumber; }
    public LocalDate getDate() { return date; }
    public String getTheme() { return theme; }
    public List<ItineraryItemResponse> getItems() { return items; }
}
