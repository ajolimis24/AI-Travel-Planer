package com.travelplanner.dto.response;

public class UserResponse {

    private final Long id;
    private final String fullName;
    private final String email;
    private final String role;
    private final String preferredCurrency;

    public UserResponse(Long id, String fullName, String email, String role, String preferredCurrency) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.preferredCurrency = preferredCurrency;
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public String getPreferredCurrency() { return preferredCurrency; }
}
