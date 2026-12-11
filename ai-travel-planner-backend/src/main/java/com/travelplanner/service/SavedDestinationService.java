package com.travelplanner.service;

import com.travelplanner.dto.response.DestinationResponse;
import com.travelplanner.entity.Destination;
import com.travelplanner.entity.SavedDestination;
import com.travelplanner.entity.User;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.repository.SavedDestinationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SavedDestinationService {

    private final SavedDestinationRepository savedDestinationRepository;
    private final DestinationRepository destinationRepository;
    private final AuthService authService;

    public SavedDestinationService(SavedDestinationRepository savedDestinationRepository,
                                   DestinationRepository destinationRepository,
                                   AuthService authService) {
        this.savedDestinationRepository = savedDestinationRepository;
        this.destinationRepository = destinationRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<DestinationResponse> getSavedDestinations(String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        return savedDestinationRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(sd -> DestinationService.toResponse(sd.getDestination(), true))
                .toList();
    }

    @Transactional
    public DestinationResponse saveDestination(Long destinationId, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        Destination destination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination not found with id: " + destinationId));

        if (!savedDestinationRepository.existsByUserIdAndDestinationId(user.getId(), destinationId)) {
            SavedDestination saved = new SavedDestination();
            saved.setUser(user);
            saved.setDestination(destination);
            savedDestinationRepository.save(saved);
        }
        return DestinationService.toResponse(destination, true);
    }

    @Transactional
    public void removeSavedDestination(Long destinationId, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        savedDestinationRepository.deleteByUserIdAndDestinationId(user.getId(), destinationId);
    }
}
