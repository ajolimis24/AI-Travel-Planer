package com.travelplanner.entity;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "saved_destinations",
        uniqueConstraints = @UniqueConstraint(name = "uk_saved_user_dest", columnNames = {"user_id", "destination_id"}),
        indexes = {
                @Index(name = "idx_saved_user", columnList = "user_id")
        })
public class SavedDestination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "destination_id", nullable = false)
    private Destination destination;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Destination getDestination() { return destination; }
    public void setDestination(Destination destination) { this.destination = destination; }

    public Instant getCreatedAt() { return createdAt; }
}
