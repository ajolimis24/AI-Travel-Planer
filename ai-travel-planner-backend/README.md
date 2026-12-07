# AI Travel Planner Backend

Java 21 + Spring Boot REST API backend for **AI Travel Planner**, powered by MySQL, Spring Data JPA, Spring Security, and Google Gemini via Spring AI.

## Architecture (Layered)

```text
Controller Layer  ->  REST endpoints & request validation (/api/v1/**)
Service Layer     ->  Business logic & orchestration
Integration Layer ->  External clients (Google Gemini, Weather, Maps)
Repository Layer  ->  Spring Data JPA persistence (MySQL)
```

## Prerequisites

- **Java 21+**
- **Maven 3.9+** (or included Maven Wrapper `mvnw.cmd` / `./mvnw`)
- **MySQL 8+**

## Environment Configuration

Copy `.env.example` to `.env` (never commit `.env`) and set your local values:

```powershell
Copy-Item .env.example .env
```

Required variables for Phase 1:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `GEMINI_API_KEY`
- `GEMINI_MODEL` (default: `gemini-2.5-flash`)

## Build & Run

```powershell
cd ai-travel-planner-backend
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

## Phase 1 Endpoints

- `GET /api/v1/health` — Overall service, database, and AI readiness
- `GET /api/v1/health/db` — MySQL connectivity check
- `GET /api/v1/health/ai` — Google Gemini configuration status
- `GET /swagger-ui/index.html` — OpenAPI / Swagger UI documentation
