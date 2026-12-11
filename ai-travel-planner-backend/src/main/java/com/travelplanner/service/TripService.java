package com.travelplanner.service;

import com.travelplanner.dto.request.CreateTripRequest;
import com.travelplanner.dto.request.UpdateBudgetRequest;
import com.travelplanner.dto.request.UpdateItineraryItemRequest;
import com.travelplanner.dto.request.UpdateTripRequest;
import com.travelplanner.dto.response.*;
import com.travelplanner.entity.*;
import com.travelplanner.enums.ExpenseCategory;
import com.travelplanner.enums.TripStatus;
import com.travelplanner.exception.BadRequestException;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.exception.UnauthorizedException;
import com.travelplanner.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@Service
public class TripService {

    private static final String DEFAULT_TRIP_IMAGE =
            "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80";

    private final TripRepository tripRepository;
    private final ItineraryDayRepository itineraryDayRepository;
    private final ItineraryItemRepository itineraryItemRepository;
    private final BudgetItemRepository budgetItemRepository;
    private final DestinationRepository destinationRepository;
    private final AuthService authService;

    public TripService(TripRepository tripRepository,
                       ItineraryDayRepository itineraryDayRepository,
                       ItineraryItemRepository itineraryItemRepository,
                       BudgetItemRepository budgetItemRepository,
                       DestinationRepository destinationRepository,
                       AuthService authService) {
        this.tripRepository = tripRepository;
        this.itineraryDayRepository = itineraryDayRepository;
        this.itineraryItemRepository = itineraryItemRepository;
        this.budgetItemRepository = budgetItemRepository;
        this.destinationRepository = destinationRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<TripResponse> getUserTrips(String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        return tripRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(TripService::toTripResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public TripResponse getTripById(Long tripId, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);
        return toTripResponse(trip);
    }

    @Transactional
    public TripResponse createTrip(CreateTripRequest req, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);

        Trip trip = new Trip();
        trip.setUser(user);
        trip.setDestination(req.getDestination().trim());
        trip.setTitle(req.getTitle() != null && !req.getTitle().isBlank()
                ? req.getTitle().trim()
                : req.getDestination().trim() + " Escape");
        trip.setStartingLocation(req.getStartingLocation());
        trip.setStartDate(req.getStartDate());
        trip.setDurationDays(req.getDurationDays());
        trip.setTravelers(req.getTravelers());
        trip.setBudgetInr(req.getBudgetInr());
        trip.setCurrency(req.getCurrency() != null && !req.getCurrency().isBlank() ? req.getCurrency() : "INR");
        trip.setTravelPace(req.getTravelPace());
        trip.setInterests(req.getInterests() != null ? String.join(", ", req.getInterests()) : null);
        trip.setStatus(parseTripStatus(req.getStatus(), TripStatus.PLANNING));
        trip.setOverview(req.getOverview());
        trip.setTravelTips(req.getTravelTips() != null ? String.join("\n", req.getTravelTips()) : null);
        trip.setImageUrl(resolveTripImage(req.getImageUrl(), req.getDestination()));

        if (req.getDays() != null) {
            for (CreateTripRequest.DayInput dayIn : req.getDays()) {
                ItineraryDay day = new ItineraryDay();
                day.setTrip(trip);
                day.setDayNumber(dayIn.getDayNumber());
                day.setDate(dayIn.getDate() != null ? dayIn.getDate()
                        : req.getStartDate().plusDays(Math.max(0, dayIn.getDayNumber() - 1)));
                day.setTheme(dayIn.getTheme());

                if (dayIn.getItems() != null) {
                    int order = 1;
                    for (CreateTripRequest.ItemInput itemIn : dayIn.getItems()) {
                        ItineraryItem item = new ItineraryItem();
                        item.setItineraryDay(day);
                        item.setTimeBlock(itemIn.getTimeBlock() != null ? itemIn.getTimeBlock() : "Morning");
                        item.setTitle(itemIn.getTitle());
                        item.setDescription(itemIn.getDescription());
                        item.setLocation(itemIn.getLocation());
                        item.setEstimatedCost(itemIn.getEstimatedCost() != null ? itemIn.getEstimatedCost() : BigDecimal.ZERO);
                        item.setSortOrder(order++);
                        day.getItems().add(item);
                    }
                }
                trip.getItineraryDays().add(day);
            }
        }

        populateDefaultBudgetItems(trip, req.getBudgetBreakdown(), req.getBudgetInr());
        Trip saved = tripRepository.save(trip);
        return toTripResponse(saved);
    }

    @Transactional
    public TripResponse updateTrip(Long tripId, UpdateTripRequest req, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);

        if (req.getTitle() != null && !req.getTitle().isBlank()) trip.setTitle(req.getTitle().trim());
        if (req.getDestination() != null && !req.getDestination().isBlank()) trip.setDestination(req.getDestination().trim());
        if (req.getStartDate() != null) trip.setStartDate(req.getStartDate());
        if (req.getDurationDays() != null) trip.setDurationDays(req.getDurationDays());
        if (req.getTravelers() != null) trip.setTravelers(req.getTravelers());
        if (req.getBudgetInr() != null) trip.setBudgetInr(req.getBudgetInr());
        if (req.getStatus() != null && !req.getStatus().isBlank()) {
            trip.setStatus(parseTripStatus(req.getStatus(), trip.getStatus()));
        }

        Trip updated = tripRepository.save(trip);
        return toTripResponse(updated);
    }

    @Transactional
    public void deleteTrip(Long tripId, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);
        tripRepository.delete(trip);
    }

    @Transactional(readOnly = true)
    public List<ItineraryDayResponse> getTripItinerary(Long tripId, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);
        return itineraryDayRepository.findByTripIdOrderByDayNumberAsc(trip.getId())
                .stream()
                .map(day -> new ItineraryDayResponse(
                        day.getId(),
                        day.getDayNumber(),
                        day.getDate(),
                        day.getTheme(),
                        day.getItems().stream()
                                .map(item -> new ItineraryItemResponse(
                                        item.getId(),
                                        item.getTimeBlock(),
                                        item.getTitle(),
                                        item.getDescription(),
                                        item.getLocation(),
                                        item.getEstimatedCost()
                                ))
                                .toList()
                ))
                .toList();
    }

    @Transactional
    public ItineraryItemResponse updateItineraryItem(Long itemId, UpdateItineraryItemRequest req, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        ItineraryItem item = itineraryItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Itinerary item not found with id: " + itemId));

        if (!item.getItineraryDay().getTrip().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You do not have permission to modify this itinerary item.");
        }

        item.setTimeBlock(req.getTimeBlock().trim());
        item.setTitle(req.getTitle().trim());
        item.setDescription(req.getDescription());
        item.setLocation(req.getLocation());
        if (req.getEstimatedCost() != null) {
            item.setEstimatedCost(req.getEstimatedCost());
        }

        ItineraryItem saved = itineraryItemRepository.save(item);
        return new ItineraryItemResponse(
                saved.getId(),
                saved.getTimeBlock(),
                saved.getTitle(),
                saved.getDescription(),
                saved.getLocation(),
                saved.getEstimatedCost()
        );
    }

    @Transactional
    public void deleteItineraryItem(Long itemId, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        ItineraryItem item = itineraryItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Itinerary item not found with id: " + itemId));

        if (!item.getItineraryDay().getTrip().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You do not have permission to delete this itinerary item.");
        }

        itineraryItemRepository.delete(item);
    }

    @Transactional(readOnly = true)
    public BudgetSummaryResponse getTripBudget(Long tripId, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);
        List<BudgetItem> items = budgetItemRepository.findByTripIdOrderByIdAsc(trip.getId());
        return toBudgetSummary(trip, items);
    }

    @Transactional
    public BudgetSummaryResponse updateTripBudget(Long tripId, UpdateBudgetRequest req, String userEmail) {
        Trip trip = getOwnedTrip(tripId, userEmail);
        trip.getBudgetItems().clear();
        budgetItemRepository.flush();

        for (UpdateBudgetRequest.BudgetEntry entry : req.getItems()) {
            ExpenseCategory category;
            try {
                category = ExpenseCategory.valueOf(entry.getCategory().trim().toUpperCase());
            } catch (IllegalArgumentException ex) {
                throw new BadRequestException("Invalid expense category: " + entry.getCategory());
            }

            BudgetItem item = new BudgetItem();
            item.setTrip(trip);
            item.setCategory(category);
            item.setDescription(entry.getDescription());
            item.setEstimatedAmount(entry.getEstimatedAmount());
            item.setActualAmount(entry.getActualAmount());
            trip.getBudgetItems().add(item);
        }

        Trip saved = tripRepository.save(trip);
        return toBudgetSummary(saved, saved.getBudgetItems());
    }

    private Trip getOwnedTrip(Long tripId, String userEmail) {
        User user = authService.getAuthenticatedUserEntity(userEmail);
        return tripRepository.findByIdAndUserId(tripId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Trip not found with id: " + tripId));
    }

    private void populateDefaultBudgetItems(Trip trip, Map<String, BigDecimal> breakdown, BigDecimal totalBudget) {
        Map<ExpenseCategory, BigDecimal> defaults = new LinkedHashMap<>();
        if (breakdown != null && !breakdown.isEmpty()) {
            defaults.put(ExpenseCategory.ACCOMMODATION, breakdown.getOrDefault("accommodation", BigDecimal.ZERO));
            defaults.put(ExpenseCategory.TRANSPORTATION, breakdown.getOrDefault("transportation", BigDecimal.ZERO));
            defaults.put(ExpenseCategory.FOOD, breakdown.getOrDefault("food", BigDecimal.ZERO));
            defaults.put(ExpenseCategory.ACTIVITIES, breakdown.getOrDefault("activities", BigDecimal.ZERO));
            defaults.put(ExpenseCategory.MISCELLANEOUS, breakdown.getOrDefault("miscellaneous", BigDecimal.ZERO));
        } else {
            defaults.put(ExpenseCategory.ACCOMMODATION, totalBudget.multiply(BigDecimal.valueOf(0.35)).setScale(0, RoundingMode.HALF_UP));
            defaults.put(ExpenseCategory.TRANSPORTATION, totalBudget.multiply(BigDecimal.valueOf(0.25)).setScale(0, RoundingMode.HALF_UP));
            defaults.put(ExpenseCategory.FOOD, totalBudget.multiply(BigDecimal.valueOf(0.20)).setScale(0, RoundingMode.HALF_UP));
            defaults.put(ExpenseCategory.ACTIVITIES, totalBudget.multiply(BigDecimal.valueOf(0.12)).setScale(0, RoundingMode.HALF_UP));
            defaults.put(ExpenseCategory.MISCELLANEOUS, totalBudget.multiply(BigDecimal.valueOf(0.08)).setScale(0, RoundingMode.HALF_UP));
        }

        defaults.forEach((cat, est) -> {
            BudgetItem item = new BudgetItem();
            item.setTrip(trip);
            item.setCategory(cat);
            item.setDescription("Estimated " + cat.name().toLowerCase() + " allocation");
            item.setEstimatedAmount(est);
            item.setActualAmount(BigDecimal.ZERO);
            trip.getBudgetItems().add(item);
        });
    }

    private String resolveTripImage(String providedImage, String destination) {
        if (providedImage != null && !providedImage.isBlank()) {
            return providedImage;
        }
        return destinationRepository.findAll().stream()
                .filter(d -> destination.toLowerCase().contains(d.getName().toLowerCase()))
                .map(Destination::getImageUrl)
                .findFirst()
                .orElse(DEFAULT_TRIP_IMAGE);
    }

    private TripStatus parseTripStatus(String raw, TripStatus fallback) {
        if (raw == null || raw.isBlank()) return fallback;
        try {
            return TripStatus.valueOf(raw.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid trip status: " + raw);
        }
    }

    private BudgetSummaryResponse toBudgetSummary(Trip trip, List<BudgetItem> items) {
        BigDecimal totalEst = items.stream()
                .map(BudgetItem::getEstimatedAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalActual = items.stream()
                .map(BudgetItem::getActualAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal remaining = trip.getBudgetInr().subtract(totalActual);

        List<BudgetItemResponse> itemDtos = items.stream()
                .map(i -> new BudgetItemResponse(
                        i.getId(),
                        i.getCategory().name(),
                        i.getDescription(),
                        i.getEstimatedAmount(),
                        i.getActualAmount()
                ))
                .toList();

        return new BudgetSummaryResponse(
                trip.getId(),
                trip.getTitle(),
                trip.getCurrency(),
                trip.getBudgetInr(),
                totalEst,
                totalActual,
                remaining,
                itemDtos
        );
    }

    public static TripResponse toTripResponse(Trip t) {
        List<String> interestList = (t.getInterests() != null && !t.getInterests().isBlank())
                ? Arrays.stream(t.getInterests().split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList()
                : List.of();
        List<String> tipsList = (t.getTravelTips() != null && !t.getTravelTips().isBlank())
                ? Arrays.stream(t.getTravelTips().split("\n")).map(String::trim).filter(s -> !s.isEmpty()).toList()
                : List.of();

        return new TripResponse(
                t.getId(),
                t.getTitle(),
                t.getDestination(),
                t.getStartingLocation(),
                t.getStartDate(),
                t.getDurationDays(),
                t.getTravelers(),
                t.getBudgetInr(),
                t.getCurrency(),
                t.getTravelPace(),
                interestList,
                t.getStatus().name(),
                t.getImageUrl(),
                t.getOverview(),
                tipsList
        );
    }
}
