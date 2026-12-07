# AI Travel Plan

An intelligent, minimal luxury travel planning web application that combines destination discovery, AI-generated itineraries, budget estimation, and trip management in one centralized dashboard.

---

## Development Progress

- [x] **Stage 1 — Dashboard UI** (Completed)
- [ ] **Stage 2 — AI Trip Planner UI**
- [ ] **Stage 3 — AI Itinerary UI**
- [ ] **Stage 4 — Explore Destinations**
- [ ] **Stage 5 — Budget Planner**
- [ ] **Stage 6 — My Trips and Saved Places**
- [ ] **Stage 7 — Spring Boot Backend**
- [ ] **Stage 8 — AI Integration**
- [ ] **Stage 9 — Authentication**
- [ ] **Stage 10 — Testing and Deployment**

---

## Stage 1 — Dashboard UI

### Folder Structure

```text
AI-Travel-Planer/
├── Backend/                 # Reserved for Spring Boot backend (Stage 7+)
├── Frontend/
│   ├── index.html           # Main Dashboard shell & modals
│   ├── css/
│   │   ├── tokens.css       # Design system color, typography, radius & shadow tokens
│   │   └── styles.css       # Layout, sidebar, card, form & responsive styles
│   └── js/
│       ├── data.js          # Sample destinations, trips, notifications & stage metadata
│       ├── components.js    # Reusable card/item renderers & INR/date formatters
│       └── app.js           # State management, search, quick planner & modal logic
└── README.md
```

### Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#F7F5F0` | Main page background |
| `--color-card` | `#FFFFFF` | Card & modal surface |
| `--color-sidebar` | `#EFECE5` | Fixed left sidebar |
| `--color-text-primary` | `#24231F` | Headings & primary body copy |
| `--color-text-secondary` | `#89867E` | Labels & secondary metadata |
| `--color-accent` | `#B49A70` | Primary accents & highlights |
| `--color-border` | `#E9E5DC` | Hairline dividers & card borders |

### How to Run (Stage 1)

1. Open `Frontend/index.html` directly in a modern browser, or serve the `Frontend/` folder with any static server (e.g., VS Code Live Server or `npx serve Frontend` / `python -m http.server 5500 --directory Frontend`).
2. Test at desktop (`>= 1024px`), tablet (`768px`), and mobile (`375px`) viewport widths.
