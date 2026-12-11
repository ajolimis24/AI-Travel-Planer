# AI Travel Plan — Full-Stack Application

A full-stack, minimal luxury AI-powered travel planning platform built with **HTML5, Tailwind CSS, Vanilla JavaScript**, **Java 21, Spring Boot 3.5, Spring Security (JWT), Spring Data JPA, MySQL**, and **Google Gemini (Spring AI)**.

---

## Project Structure

```text
AI-Travel-Planer/
├── Frontend/
│   ├── index.html           # Dashboard, AI Planner, Explore, My Trips, Budget, Saved, Settings & Auth Modal
│   ├── css/
│   │   ├── tokens.css       # Design system tokens
│   │   └── styles.css       # Layout, sidebar, card, form & responsive styles
│   └── js/
│       ├── api.js           # Centralized Fetch API client (http://localhost:8080/api) + JWT attachment
│       ├── auth.js          # Login / Register / Session controller
│       ├── data.js          # Notifications & fallback metadata
│       ├── components.js    # Reusable card, itinerary & budget renderers
│       └── app.js           # Full-stack UI controller
├── ai-travel-planner-backend/
│   ├── pom.xml
│   ├── .env.example
│   └── src/main/java/com/travelplanner/
│       ├── config/          # SecurityConfig, CorsConfig, GeminiConfig, OpenApiConfig, DataInitializer
│       ├── controller/      # Health, Auth, Destination, Trip, Itinerary, Budget, SavedDestination, AIItinerary
│       ├── dto/             # Request & Response DTOs
│       ├── entity/          # User, Destination, Trip, ItineraryDay, ItineraryItem, BudgetItem, SavedDestination
│       ├── enums/           # UserRole, TripStatus, ExpenseCategory, BookingStatus, TravelStyle
│       ├── exception/       # GlobalExceptionHandler & custom exceptions
│       ├── integration/     # GeminiClient
│       ├── repository/      # Spring Data JPA repositories
│       ├── security/        # JwtTokenProvider, JwtAuthenticationFilter, CustomUserDetailsService
│       └── service/         # Auth, Destination, Trip, SavedDestination, AIItinerary, Health
└── README.md
```

---

## Backend REST Endpoints (`/api`)

- **Health**: `GET /api/health`, `GET /api/v1/health`, `GET /api/v1/health/db`, `GET /api/v1/health/ai`
- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- **Destinations**: `GET /api/destinations`, `GET /api/destinations/{id}`, `GET /api/destinations/search`
- **Trips**: `POST /api/trips`, `GET /api/trips`, `GET /api/trips/{id}`, `PUT /api/trips/{id}`, `DELETE /api/trips/{id}`
- **Itinerary**: `GET /api/trips/{tripId}/itinerary`, `PUT /api/itinerary-items/{id}`, `DELETE /api/itinerary-items/{id}`
- **Budget**: `GET /api/trips/{tripId}/budget`, `PUT /api/trips/{tripId}/budget`
- **Saved Destinations**: `GET /api/saved-destinations`, `POST /api/saved-destinations/{destinationId}`, `DELETE /api/saved-destinations/{destinationId}`
- **AI Itinerary**: `POST /api/ai/itineraries/generate`

---

## How to Run Full-Stack

### 1. Start the Spring Boot Backend
Set your MySQL and Gemini environment variables (see `ai-travel-planner-backend/.env.example`), then run:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/ai_travel_plan?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your_mysql_password"
$env:GEMINI_API_KEY = "your_gemini_api_key"
cd ai-travel-planner-backend
.\mvnw.cmd spring-boot:run
```

Backend runs on `http://localhost:8080` (Swagger UI: `http://localhost:8080/swagger-ui/index.html`).

### 2. Start the Frontend
Serve `Frontend/` on `http://127.0.0.1:5500` (e.g., VS Code Live Server or Python):

```powershell
python -m http.server 5500 --directory Frontend
```

Open `http://127.0.0.1:5500` in your browser. Click **Sign In** → **Use Demo Credentials** (`ananya@aitravelplan.app` / `Travel@2027`) or create a new account.
