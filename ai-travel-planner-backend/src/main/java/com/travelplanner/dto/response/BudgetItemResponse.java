package com.travelplanner.dto.response;

import java.math.BigDecimal;

public class BudgetItemResponse {

    private final Long id;
    private final String category;
    private final String description;
    private final BigDecimal estimatedAmount;
    private final BigDecimal actualAmount;

    public BudgetItemResponse(Long id, String category, String description,
                              BigDecimal estimatedAmount, BigDecimal actualAmount) {
        this.id = id;
        this.category = category;
        this.description = description;
        this.estimatedAmount = estimatedAmount;
        this.actualAmount = actualAmount;
    }

    public Long getId() { return id; }
    public String getCategory() { return category; }
    public String getDescription() { return description; }
    public BigDecimal getEstimatedAmount() { return estimatedAmount; }
    public BigDecimal getActualAmount() { return actualAmount; }
}
