# Mood-Based Recipe Finder — Implementation Plan

## Overview
A full-stack web app where users select a mood, the UI dynamically transforms its theme, and an Express backend returns curated recipe cards filtered by mood attributes.

---

## Architecture

```
Mood-Based Recipe Finder/
├── backend/                  # Express.js server
│   ├── server.js
│   ├── package.json
│   └── data/
│       └── recipes.json      # 15 recipes with mood tags
└── frontend/                 # Angular 17 app
    ├── src/
    │   ├── app/
    │   │   ├── app.component.*
    │   │   ├── mood-selector/
    │   │   ├── recipe-card/
    │   │   └── services/recipe.service.ts
    │   └── styles.css
    └── package.json
```

---

## Backend (Express.js)

### Endpoints
- `GET /api/recipes?mood=lazy` — returns a random recipe for the given mood
- `GET /api/recipes/shuffle?mood=lazy&exclude=id` — returns a different recipe

### Data Model (recipes.json)
```json
{
  "id": "001",
  "name": "One-Pot Creamy Pasta",
  "mood": ["lazy"],
  "tag": "No dishes to wash",
  "vibe": "This meal feels like a warm hug on a rainy day.",
  "image": "pasta.jpg",
  "time": "20 mins",
  "attributes": ["minimal cleanup", "comfort food"],
  "steps": ["Boil pasta in pot", "Add cream sauce", "Serve!"]
}
```

---

## Frontend (Angular)

### Mood Themes (ngClass)
| Mood | Background | Accent | Font Style |
|------|-----------|--------|-----------|
| Lazy | Lavender gradient | Soft purple | Rounded, relaxed |
| Energetic | Vibrant yellow/orange | Hot orange | Bold, snappy |
| Stressed | Forest green | Mint | Minimal, clean |
| Happy | Warm pink/coral | Gold | Playful, bubbly |
| Cozy | Amber/brown | Terracotta | Serif, warm |

### Components
1. **AppComponent** — holds global theme state, applies ngClass
2. **MoodSelectorComponent** — mood buttons with hover animations
3. **RecipeCardComponent** — renders card with tag, vibe, image, badge
4. **RecipeService** — HTTP calls to Express backend

### Interactions
- Mood click → theme switch + API call → card animation in
- "Show Me How" → expand steps with slide animation
- "I'm Not Feeling This" → shuffle animation + new API call
- "Done!" → confetti burst animation

---

## Verification Plan
1. Run Express server (`node server.js`) → test all mood endpoints
2. Run Angular dev server (`ng serve`) → verify theme switching
3. Test all 3 action buttons
4. Check CORS and HTTP connectivity between frontend/backend
