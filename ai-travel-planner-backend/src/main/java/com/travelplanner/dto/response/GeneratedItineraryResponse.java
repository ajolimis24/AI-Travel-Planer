package com.travelplanner.dto.response;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class GeneratedItineraryResponse {

    private String tripTitle;
    private String destination;
    private Integer duration;
    private String currency;
    private BigDecimal estimatedBudget;
    private String overview;
    private List<DayPlan> days;
    private Map<String, BigDecimal> budgetBreakdown;
    private List<String> travelTips;
    private String disclaimer;

    public static class DayPlan {
        private Integer day;
        private String date;
        private String theme;
        private List<ActivityPlan> activities;

        public Integer getDay() { return day; }
        public void setDay(Integer day) { this.day = day; }
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public String getTheme() { return theme; }
        public void setTheme(String theme) { this.theme = theme; }
        public List<ActivityPlan> getActivities() { return activities; }
        public void setActivities(List<ActivityPlan> activities) { this.activities = activities; }
    }

    public static class ActivityPlan {
        private String time;
        private String activity;
        private String description;
        private String location;
        private BigDecimal estimatedCost;

        public String getTime() { return time; }
        public void setTime(String time) { this.time = time; }
        public String getActivity() { return activity; }
        public void setActivity(String activity) { this.activity = activity; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public BigDecimal getEstimatedCost() { return estimatedCost; }
        public void setEstimatedCost(BigDecimal estimatedCost) { this.estimatedCost = estimatedCost; }
    }

    public String getTripTitle() { return tripTitle; }
    public void setTripTitle(String tripTitle) { this.tripTitle = tripTitle; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public BigDecimal getEstimatedBudget() { return estimatedBudget; }
    public void setEstimatedBudget(BigDecimal estimatedBudget) { this.estimatedBudget = estimatedBudget; }
    public String getOverview() { return overview; }
    public void setOverview(String overview) { this.overview = overview; }
    public List<DayPlan> getDays() { return days; }
    public void setDays(List<DayPlan> days) { this.days = days; }
    public Map<String, BigDecimal> getBudgetBreakdown() { return budgetBreakdown; }
    public void setBudgetBreakdown(Map<String, BigDecimal> budgetBreakdown) { this.budgetBreakdown = budgetBreakdown; }
    public List<String> getTravelTips() { return travelTips; }
    public void setTravelTips(List<String> travelTips) { this.travelTips = travelTips; }
    public String getDisclaimer() { return disclaimer; }
    public void setDisclaimer(String disclaimer) { this.disclaimer = disclaimer; }
}
