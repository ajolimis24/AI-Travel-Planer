package com.travelplanner.dto.response;

import java.math.BigDecimal;
import java.util.List;

public class BudgetSummaryResponse {

    private final Long tripId;
    private final String tripTitle;
    private final String currency;
    private final BigDecimal plannedBudget;
    private final BigDecimal totalEstimated;
    private final BigDecimal totalActual;
    private final BigDecimal remainingBudget;
    private final List<BudgetItemResponse> items;

    public BudgetSummaryResponse(Long tripId, String tripTitle, String currency, BigDecimal plannedBudget,
                                 BigDecimal totalEstimated, BigDecimal totalActual,
                                 BigDecimal remainingBudget, List<BudgetItemResponse> items) {
        this.tripId = tripId;
        this.tripTitle = tripTitle;
        this.currency = currency;
        this.plannedBudget = plannedBudget;
        this.totalEstimated = totalEstimated;
        this.totalActual = totalActual;
        this.remainingBudget = remainingBudget;
        this.items = items;
    }

    public Long getTripId() { return tripId; }
    public String getTripTitle() { return tripTitle; }
    public String getCurrency() { return currency; }
    public BigDecimal getPlannedBudget() { return plannedBudget; }
    public BigDecimal getTotalEstimated() { return totalEstimated; }
    public BigDecimal getTotalActual() { return totalActual; }
    public BigDecimal getRemainingBudget() { return remainingBudget; }
    public List<BudgetItemResponse> getItems() { return items; }
}
