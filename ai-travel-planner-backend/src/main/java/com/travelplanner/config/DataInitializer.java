package com.travelplanner.config;

import com.travelplanner.entity.*;
import com.travelplanner.enums.ExpenseCategory;
import com.travelplanner.enums.TripStatus;
import com.travelplanner.enums.UserRole;
import com.travelplanner.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Seeds initial curated destinations and a demo explorer account on first startup.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final DestinationRepository destinationRepository;
    private final UserRepository userRepository;
    private final TripRepository tripRepository;
    private final SavedDestinationRepository savedDestinationRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(DestinationRepository destinationRepository,
                           UserRepository userRepository,
                           TripRepository tripRepository,
                           SavedDestinationRepository savedDestinationRepository,
                           PasswordEncoder passwordEncoder) {
        this.destinationRepository = destinationRepository;
        this.userRepository = userRepository;
        this.tripRepository = tripRepository;
        this.savedDestinationRepository = savedDestinationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        List<Destination> destinations = seedDestinations();
        seedDemoUser(destinations);
    }

    private List<Destination> seedDestinations() {
        if (destinationRepository.count() > 0) {
            return destinationRepository.findAll();
        }

        List<Destination> items = List.of(
                buildDest("Kyoto", "Japan", "Culture",
                        "Timeless cedar temples, serene bamboo groves in Arashiyama, and refined kaiseki dining along the Kamo River.",
                        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
                        "4.9", true, 135000, "Culture, Historical, Relaxation", true),
                buildDest("Amalfi Coast", "Italy", "Relaxation",
                        "Cliffside lemon groves, pastel coastal villages, and sunlit Mediterranean terraces from Positano to Ravello.",
                        "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
                        "4.8", true, 185000, "Relaxation, Food, Nature", true),
                buildDest("Udaipur", "India", "Historical",
                        "Lakeside marble palaces, heritage havelis, and tranquil sunset boat rides across Lake Pichola.",
                        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
                        "4.8", true, 42000, "Historical, Culture, Relaxation", true),
                buildDest("Zermatt", "Switzerland", "Nature",
                        "Car-free alpine village beneath the Matterhorn offering panoramic rail journeys and crisp mountain trails.",
                        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80",
                        "4.9", true, 210000, "Nature, Adventure, Relaxation", true),
                buildDest("Marrakech", "Morocco", "Culture",
                        "Intricate courtyard riads, terracotta medinas, saffron-scented souks, and Atlas Mountain day excursions.",
                        "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=900&q=80",
                        "4.7", false, 98000, "Culture, Shopping, Food", true),
                buildDest("Ubud, Bali", "Indonesia", "Nature",
                        "Emerald terraced rice paddies, holistic wellness retreats, and tranquil jungle villas.",
                        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
                        "4.8", true, 72000, "Nature, Relaxation, Food", true),
                buildDest("Santorini", "Greece", "Relaxation",
                        "Whitewashed caldera suites, volcanic cliffside sunsets in Oia, and Aegean sailing excursions.",
                        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80",
                        "4.8", true, 165000, "Relaxation, Culture, Food", false),
                buildDest("Leh-Ladakh", "India", "Adventure",
                        "High-altitude Himalayan passes, cobalt glacial lakes, and centuries-old cliffside monasteries.",
                        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=900&q=80",
                        "4.9", true, 48000, "Adventure, Nature, Historical", false)
        );
        return destinationRepository.saveAll(items);
    }

    private void seedDemoUser(List<Destination> destinations) {
        if (userRepository.existsByEmail("ananya@aitravelplan.app")) {
            return;
        }

        User demo = new User();
        demo.setFullName("Ananya Sharma");
        demo.setEmail("ananya@aitravelplan.app");
        demo.setPasswordHash(passwordEncoder.encode("Travel@2027"));
        demo.setRole(UserRole.USER);
        demo.setPreferredCurrency("INR");
        demo = userRepository.save(demo);

        // Save 2 favourite destinations
        if (destinations.size() >= 3) {
            saveFav(demo, destinations.get(0));
            saveFav(demo, destinations.get(2));
        }

        // Seed 2 starter trips
        Trip kyoto = buildTrip(demo, "Kyoto Cherry Blossom Escape", "Kyoto, Japan", "Bengaluru",
                LocalDate.of(2027, 3, 18), 5, 2, 180000, TripStatus.UPCOMING,
                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
                "A balanced 5-day spring itinerary blending Kyoto's historic temples, Arashiyama groves, and local dining.");

        ItineraryDay d1 = new ItineraryDay();
        d1.setTrip(kyoto);
        d1.setDayNumber(1);
        d1.setDate(LocalDate.of(2027, 3, 18));
        d1.setTheme("Arrival & Higashiyama Heritage");
        d1.getItems().add(buildItem(d1, "Morning", "Fushimi Inari Taisha Walk", "Early morning walk through the vermilion torii gates.", "Fushimi Ward", 500, 1));
        d1.getItems().add(buildItem(d1, "Afternoon", "Kiyomizu-dera & Ninenzaka", "Explore wooden temple terraces and preserved machiya lanes.", "Higashiyama", 1200, 2));
        d1.getItems().add(buildItem(d1, "Evening", "Pontocho Alley Dinner", "Traditional riverside dinner along Pontocho.", "Pontocho", 3500, 3));
        kyoto.getItineraryDays().add(d1);

        addDefaultBudget(kyoto, 65000, 45000, 35000, 20000, 15000);
        tripRepository.save(kyoto);

        Trip udaipur = buildTrip(demo, "Udaipur Lakeside Retreat", "Udaipur, India", "Mumbai",
                LocalDate.of(2027, 1, 22), 4, 2, 58000, TripStatus.PLANNING,
                "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
                "A relaxed heritage getaway around Lake Pichola and the City Palace.");
        addDefaultBudget(udaipur, 22000, 14000, 12000, 6000, 4000);
        tripRepository.save(udaipur);
    }

    private Destination buildDest(String name, String country, String category, String desc, String img,
                                  String rating, boolean verified, int budget, String tags, boolean popular) {
        Destination d = new Destination();
        d.setName(name);
        d.setCountry(country);
        d.setCategory(category);
        d.setDescription(desc);
        d.setImageUrl(img);
        d.setRating(new BigDecimal(rating));
        d.setVerified(verified);
        d.setStartingBudgetInr(BigDecimal.valueOf(budget));
        d.setTags(tags);
        d.setPopular(popular);
        return d;
    }

    private void saveFav(User user, Destination dest) {
        SavedDestination sd = new SavedDestination();
        sd.setUser(user);
        sd.setDestination(dest);
        savedDestinationRepository.save(sd);
    }

    private Trip buildTrip(User user, String title, String dest, String origin, LocalDate start,
                           int days, int travelers, int budget, TripStatus status, String img, String overview) {
        Trip t = new Trip();
        t.setUser(user);
        t.setTitle(title);
        t.setDestination(dest);
        t.setStartingLocation(origin);
        t.setStartDate(start);
        t.setDurationDays(days);
        t.setTravelers(travelers);
        t.setBudgetInr(BigDecimal.valueOf(budget));
        t.setCurrency("INR");
        t.setTravelPace("MODERATE");
        t.setStatus(status);
        t.setImageUrl(img);
        t.setOverview(overview);
        return t;
    }

    private ItineraryItem buildItem(ItineraryDay day, String time, String title, String desc,
                                    String loc, int cost, int order) {
        ItineraryItem item = new ItineraryItem();
        item.setItineraryDay(day);
        item.setTimeBlock(time);
        item.setTitle(title);
        item.setDescription(desc);
        item.setLocation(loc);
        item.setEstimatedCost(BigDecimal.valueOf(cost));
        item.setSortOrder(order);
        return item;
    }

    private void addDefaultBudget(Trip trip, int acc, int trans, int food, int act, int misc) {
        trip.getBudgetItems().add(buildBudget(trip, ExpenseCategory.ACCOMMODATION, acc));
        trip.getBudgetItems().add(buildBudget(trip, ExpenseCategory.TRANSPORTATION, trans));
        trip.getBudgetItems().add(buildBudget(trip, ExpenseCategory.FOOD, food));
        trip.getBudgetItems().add(buildBudget(trip, ExpenseCategory.ACTIVITIES, act));
        trip.getBudgetItems().add(buildBudget(trip, ExpenseCategory.MISCELLANEOUS, misc));
    }

    private BudgetItem buildBudget(Trip trip, ExpenseCategory cat, int est) {
        BudgetItem b = new BudgetItem();
        b.setTrip(trip);
        b.setCategory(cat);
        b.setDescription("Estimated " + cat.name().toLowerCase() + " allocation");
        b.setEstimatedAmount(BigDecimal.valueOf(est));
        b.setActualAmount(BigDecimal.ZERO);
        return b;
    }
}
