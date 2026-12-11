package com.travelplanner.service;

import com.travelplanner.dto.response.DestinationResponse;
import com.travelplanner.entity.Destination;
import com.travelplanner.entity.User;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.repository.SavedDestinationRepository;
import com.travelplanner.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DestinationService {

    private final DestinationRepository destinationRepository;
    private final SavedDestinationRepository savedDestinationRepository;
    private final UserRepository userRepository;

    public DestinationService(DestinationRepository destinationRepository,
                              SavedDestinationRepository savedDestinationRepository,
                              UserRepository userRepository) {
        this.destinationRepository = destinationRepository;
        this.savedDestinationRepository = savedDestinationRepository;
        this.userRepository = userRepository;
    }

    public List<DestinationResponse> getAllDestinations(String userEmail) {
        Set<Long> savedIds = resolveSavedIds(userEmail);
        return destinationRepository.findAll().stream()
                .map(d -> toResponse(d, savedIds.contains(d.getId())))
                .toList();
    }

    public DestinationResponse getDestinationById(Long id, String userEmail) {
        Destination dest = destinationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Destination not found with id: " + id));
        Set<Long> savedIds = resolveSavedIds(userEmail);
        return toResponse(dest, savedIds.contains(dest.getId()));
    }

    public List<DestinationResponse> searchDestinations(String keyword, String category, String country,
                                                        BigDecimal maxBudget, String userEmail) {
        String cleanKeyword = (keyword != null && !keyword.isBlank()) ? keyword.trim() : null;
        String cleanCategory = (category != null && !category.isBlank() && !"ALL".equalsIgnoreCase(category))
                ? category.trim() : null;
        String cleanCountry = (country != null && !country.isBlank() && !"ALL".equalsIgnoreCase(country))
                ? country.trim() : null;

        Set<Long> savedIds = resolveSavedIds(userEmail);
        return destinationRepository.searchDestinations(cleanKeyword, cleanCategory, cleanCountry, maxBudget)
                .stream()
                .map(d -> toResponse(d, savedIds.contains(d.getId())))
                .toList();
    }

    private Set<Long> resolveSavedIds(String userEmail) {
        if (userEmail == null || userEmail.isBlank()) {
            return Collections.emptySet();
        }
        return userRepository.findByEmail(userEmail)
                .map(user -> savedDestinationRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                        .stream()
                        .map(sd -> sd.getDestination().getId())
                        .collect(Collectors.toSet()))
                .orElse(Collections.emptySet());
    }

    public static DestinationResponse toResponse(Destination d, boolean saved) {
        List<String> tagList = (d.getTags() != null && !d.getTags().isBlank())
                ? Arrays.stream(d.getTags().split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList()
                : List.of(d.getCategory());
        return new DestinationResponse(
                d.getId(),
                d.getName(),
                d.getCountry(),
                d.getCategory(),
                d.getDescription(),
                d.getImageUrl(),
                d.getRating(),
                d.isVerified(),
                d.getStartingBudgetInr(),
                tagList,
                d.isPopular(),
                saved
        );
    }
}
