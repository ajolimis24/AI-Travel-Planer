package com.travelplanner.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.List;

public class UpdateBudgetRequest {

    @NotEmpty(message = "At least one budget item is required")
    @Valid
    private List<BudgetEntry> items;

    public static class BudgetEntry {
        @NotNull(message = "Category is required")
        private String category;

        private String description;

        @NotNull
        @DecimalMin("0")
        private BigDecimal estimatedAmount;

        @NotNull
        @DecimalMin("0")
        private BigDecimal actualAmount;

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public BigDecimal getEstimatedAmount() { return estimatedAmount; }
        public void setEstimatedAmount(BigDecimal estimatedAmount) { this.estimatedAmount = estimatedAmount; }
        public BigDecimal getActualAmount() { return actualAmount; }
        public void setActualAmount(BigDecimal actualAmount) { this.actualAmount = actualAmount; }
    }

    public List<BudgetEntry> getItems() { return items; }
    public void setItems(List<BudgetEntry> items) { this.items = items; }
}
