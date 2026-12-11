package com.travelplanner.dto.response;

import java.math.BigDecimal;
import java.util.List;

public class DestinationResponse {

    private final Long id;
    private final String name;
    private final String country;
    private final String category;
    private final String description;
    private final String image;
    private final BigDecimal rating;
    private final boolean verified;
    private final BigDecimal startingBudgetInr;
    private final List<String> tags;
    private final boolean popular;
    private final boolean saved;

    public DestinationResponse(Long id, String name, String country, String category, String description,
                               String image, BigDecimal rating, boolean verified, BigDecimal startingBudgetInr,
                               List<String> tags, boolean popular, boolean saved) {
        this.id = id;
        this.name = name;
        this.country = country;
        this.category = category;
        this.description = description;
        this.image = image;
        this.rating = rating;
        this.verified = verified;
        this.startingBudgetInr = startingBudgetInr;
        this.tags = tags;
        this.popular = popular;
        this.saved = saved;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCountry() { return country; }
    public String getCategory() { return category; }
    public String getDescription() { return description; }
    public String getImage() { return image; }
    public BigDecimal getRating() { return rating; }
    public boolean isVerified() { return verified; }
    public BigDecimal getStartingBudgetInr() { return startingBudgetInr; }
    public List<String> getTags() { return tags; }
    public boolean isPopular() { return popular; }
    public boolean isSaved() { return saved; }
}
