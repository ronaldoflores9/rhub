RHub Product Requirements Document

1. Product Name

RHub

2. Tagline

Your Personal Mission Control

3. Product Vision

RHub is a private personal command center designed to help the user manage daily tasks, gym progress, movie tracking, personal collections, aerospace tools, and smart automations from one centralized dashboard.

The app should feel like a modern mission-control system for personal life: organized, visual, modular, and data-driven.

RHub is not intended to be a public social platform. It is a private productivity and tracking dashboard built for personal use.

⸻

4. Core Goals

The main goals of RHub are:

1. Help the user organize daily tasks and priorities.
2. Track personal fitness routines, workout history, body weight, and gym progress.
3. Track watched movies, watchlist movies, ratings, favorite genres, and movie recommendations.
4. Manage personal collections and track estimated value over time.
5. Provide aerospace-inspired tools, logs, calculators, and space data.
6. Create useful automations such as daily missions, weekly reviews, reminders, insights, and progress summaries.
7. Make personal data visually understandable using dashboards, metrics, and charts.

⸻

5. Target User

The primary user is the app creator.

The user is technical, interested in engineering, software, aerospace, fitness, movies, personal organization, and data visualization.

The app should be built in a way that is easy to expand over time.

⸻

6. Design Direction

RHub should feel like a clean, modern, personal mission-control dashboard.

Visual Style

* Modern
* Clean
* Dark-mode friendly
* Slightly aerospace-inspired
* Professional
* Organized
* Dashboard-heavy
* Card-based UI
* Data visualization focused

Avoid

* Overly childish sci-fi design
* Too many animations
* Cluttered layouts
* Building every feature at once
* Hardcoded messy logic
* Overcomplicated architecture too early

⸻

7. Recommended Tech Stack

Frontend

* Next.js App Router
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* Recharts for graphs and analytics

Backend / Database

* Supabase for authentication and PostgreSQL database
* Prisma can be considered later if needed
* Supabase Row Level Security should be used once authentication is implemented

Deployment

* Vercel

APIs

External APIs should be added gradually. The first version should use mock data and manual entries.

Possible future APIs:

* TMDB API for movies
* NASA API for aerospace content
* Launch tracking API for upcoming rocket launches
* eBay Browse API or similar for collection pricing
* Weather APIs for dashboard context
* PDF generation APIs for weekly reports
* Free APIs discovered from free-for.dev

⸻

8. Product Modules

8.1 Dashboard

The dashboard is the home page of RHub.

Purpose

Give the user a quick overview of their personal day and progress.

Dashboard Cards

Initial dashboard cards should include:

1. Today’s Tasks
2. Gym Progress
3. Movie Recommendation
4. Collection Value
5. Space Daily Brief
6. Weekly Review
7. Personal Streaks

MVP Requirements

* Show mock data initially.
* Use reusable dashboard card components.
* Make the dashboard responsive.
* Keep the page visually clean.
* Each card should link to its corresponding module.

Future Features

* AI-generated daily mission summary
* Weekly performance review
* Smart suggestions
* Integration with real user data

⸻

8.2 Tasks / TODO Module

Purpose

Allow the user to manage daily tasks and personal priorities.

Core Features

The user should be able to:

* Create tasks
* Edit tasks
* Delete tasks
* Mark tasks as complete
* Assign priority
* Assign category
* Assign date
* View today’s tasks
* View weekly tasks
* Filter tasks

Task Fields

Each task should include:

* id
* title
* description
* date
* priority: low, medium, high
* category: personal, work, study, gym, project
* completed
* createdAt
* updatedAt

MVP Requirements

* Use local state or localStorage first.
* Later migrate to Supabase.
* Create reusable components:
    * TaskCard
    * TaskForm
    * TaskFilters
    * TaskStats

Future Features

* Recurring tasks
* Subtasks
* Drag-and-drop ordering
* Calendar view
* Smart task suggestions
* Daily mission generation

⸻

8.3 Gym Module

Purpose

Help the user track gym routines, exercises, progress, body weight, and strength improvements.

Core Features

The user should be able to:

* Create routines
* Add exercises to routines
* Log workouts
* Track sets, reps, and weight
* Track body weight
* View exercise history
* See progress charts
* Receive progression suggestions

Workout Routine Fields

Each routine should include:

* id
* name
* description
* split type
* createdAt
* updatedAt

Examples:

* Push Day
* Pull Day
* Leg Day
* Upper Body
* Lower Body
* Full Body

Exercise Fields

Each exercise should include:

* id
* name
* muscleGroup
* equipment
* notes

Workout Log Fields

Each workout log should include:

* id
* date
* routineId
* exerciseId
* sets
* reps
* weight
* perceived difficulty
* notes

Progression Logic

Initial simple logic:

If the user completes all target sets and reps with good difficulty, suggest increasing weight by 2.5 to 5 lb next session.

If the user fails to reach minimum reps, suggest keeping the same weight or reducing slightly.

If fatigue is high, suggest maintaining weight or taking a lighter session.

MVP Requirements

* Start with manual input.
* Use mock data first.
* Create charts using Recharts.
* Track at least:
    * workout frequency
    * body weight
    * volume per exercise
    * estimated progress

Future Features

* Estimated one-rep max
* Weekly volume per muscle group
* PR detection
* Deload suggestions
* Fitness score
* AI-generated gym insights

⸻

8.4 Movies Module

Purpose

Allow the user to track movies they have watched, want to watch, rated, reviewed, and receive recommendations.

Core Features

The user should be able to:

* Search for movies
* Add movies to watchlist
* Mark movies as watched
* Rate movies from 0 to 5 stars
* Write personal notes or reviews
* Mark movies as favorites
* View movie analytics

Movie Fields

Each saved movie should include:

* id
* tmdbId
* title
* posterUrl
* releaseYear
* genres
* status: watchlist, watched, favorite, abandoned
* userRating
* userReview
* watchedDate
* createdAt
* updatedAt

MVP Requirements

* Start with manual/mock movies.
* Add TMDB API later.
* Create reusable components:
    * MovieCard
    * MovieSearch
    * MovieRating
    * MovieStats
    * MovieCharts

Analytics

The module should eventually show:

* Movies watched per month
* Average rating
* Favorite genres
* Highest-rated movies
* Ratings by genre
* Watchlist count
* Recommended movies

Recommendation Logic

Initial simple recommendation algorithm:

1. Look at movies rated 4 or 5 stars.
2. Extract the most common genres.
3. Optionally extract repeated actors/directors later.
4. Use TMDB similar movies or genre search.
5. Remove movies the user has already watched.
6. Sort by match score and popularity.

Future Features

* AI recommendations
* Director/actor preference tracking
* Streaming provider availability
* Advanced taste profile
* Movie mood selector

⸻

8.5 Collections Module

Purpose

Allow the user to track personal collections and their estimated value over time.

Collections may include collectibles, games, cards, sneakers, electronics, or any custom item type.

Core Features

The user should be able to:

* Add collection items
* Add purchase price
* Add estimated current value
* Add item condition
* Add item category
* Add notes
* Track value over time
* View total invested vs current estimated value

Collection Item Fields

Each item should include:

* id
* name
* category
* description
* purchasePrice
* currentEstimatedValue
* condition
* purchaseDate
* imageUrl
* notes
* createdAt
* updatedAt

Price Snapshot Fields

Each price snapshot should include:

* id
* itemId
* estimatedValue
* source
* date

MVP Requirements

* Start fully manual.
* No API connection in first version.
* Allow the user to update current estimated value manually.
* Show basic analytics:
    * total invested
    * total current estimated value
    * gain/loss
    * value by category

Future API Ideas

* eBay Browse API
* Amazon-related APIs where allowed
* Custom scraping tools only if legally and technically appropriate
* Free API resources from free-for.dev

Future Features

* Price history graph
* Price alerts
* Category analytics
* Item image upload
* Automatic market price estimation

⸻

8.6 Aerospace / Space Module

Purpose

Add an aerospace-inspired section that connects the user’s interest in rocketry, engineering, and space.

Core Features

Possible features include:

1. Space Daily Brief
2. NASA Astronomy Picture of the Day
3. Upcoming rocket launches
4. Rocketry calculators
5. Mission logs
6. Engineering notes
7. Unit converters
8. Launch checklist

Space Daily Brief

This section can show:

* Image or fact of the day
* Upcoming launches
* NASA APOD
* Space weather alerts
* Near-Earth object data
* Engineering quote or concept

Rocketry Calculators

Possible calculators:

* Thrust-to-weight ratio
* Parachute descent rate
* Apogee estimate
* Unit conversion
* Burn time summary
* Basic stress or pressure calculator
* Motor impulse classification reference

Mission Log Fields

Each mission log should include:

* id
* title
* date
* project
* objective
* notes
* result
* lessonsLearned
* attachments
* createdAt
* updatedAt

MVP Requirements

* Start with static/mock content.
* Create page structure for:
    * /space
    * /space/daily-brief
    * /space/calculators
    * /space/mission-log

Future Features

* NASA API integration
* Launch API integration
* Engineering calculators
* DRACO-style project logs
* Exportable mission reports

⸻

8.7 Automations Module

Purpose

Create smart personal automation features that summarize, recommend, and detect patterns across the user’s data.

Possible Automations

1. Daily Mission Generator
2. Weekly Review
3. Gym Progression Suggestions
4. Movie Recommendation Engine
5. Collection Price Watcher
6. Streak Tracker
7. Task Reminder System
8. Personal Insights Engine
9. PDF Weekly Report Generator

MVP Requirements

* Do not implement full automations at first.
* Create placeholder page at /automations or include automations under dashboard/settings.
* Add mock examples of future automations.

Future Features

* Scheduled weekly report
* Email summary
* Push notification
* AI-generated insights
* API-based price checks
* Progress summaries

⸻

9. Suggested Routes

Initial routes:

* /dashboard
* /tasks
* /gym
* /movies
* /collections
* /space
* /settings

Future routes:

* /automations
* /reports
* /space/calculators
* /space/mission-log
* /movies/analytics
* /gym/progress
* /collections/analytics

⸻

10. Suggested Folder Structure

Recommended structure:

src/
  app/
    dashboard/
      page.tsx
    tasks/
      page.tsx
    gym/
      page.tsx
    movies/
      page.tsx
    collections/
      page.tsx
    space/
      page.tsx
    settings/
      page.tsx
    layout.tsx
    page.tsx
  components/
    layout/
      app-sidebar.tsx
      app-header.tsx
      main-shell.tsx
    dashboard/
      dashboard-card.tsx
      metric-card.tsx
    tasks/
      task-card.tsx
      task-form.tsx
      task-filters.tsx
      task-stats.tsx
    gym/
    movies/
    collections/
    space/
    ui/
  lib/
    utils.ts
    constants.ts
    mock-data.ts
  types/
    task.ts
    gym.ts
    movie.ts
    collection.ts
    space.ts
  hooks/
  services/
    tmdb.ts
    nasa.ts
    collections.ts
docs/
  PRD.md
  integrations-roadmap.md
  phases.md

⸻

11. Development Phases

Phase 1: Base App Shell

Goal: Build the foundation.

Requirements:

* Next.js App Router
* TypeScript
* Tailwind CSS
* shadcn/ui
* Dashboard layout
* Sidebar navigation
* Header
* Dark mode
* Responsive design
* Placeholder pages
* Mock dashboard cards

Do not connect any database or external API yet.

⸻

Phase 2: Tasks Module

Goal: Build the first functional module.

Requirements:

* CRUD tasks
* Task categories
* Priorities
* Date filtering
* Completed/pending states
* Task stats
* Local state or localStorage first
* Later migrate to Supabase

⸻

Phase 3: Movies Module

Goal: Build movie tracking.

Requirements:

* Manual/mock movies first
* Movie cards
* Rating system
* Watchlist/watched states
* Basic charts
* Later connect TMDB API

⸻

Phase 4: Gym Module

Goal: Build workout tracking.

Requirements:

* Routines
* Exercises
* Workout logs
* Body weight logs
* Progress charts
* Simple progression logic

⸻

Phase 5: Collections Module

Goal: Build collection inventory.

Requirements:

* Manual item creation
* Purchase price
* Current estimated value
* Condition
* Category
* Value charts
* Later add external pricing APIs

⸻

Phase 6: Aerospace Module

Goal: Build space and engineering tools.

Requirements:

* Space dashboard
* Daily brief placeholder
* Mission log
* Rocketry calculators
* Later NASA/launch APIs

⸻

Phase 7: Database and Authentication

Goal: Persist data privately.

Requirements:

* Supabase Auth
* Supabase database
* Database schema
* User-owned data
* Row Level Security
* Migrate local/mock data to real database

⸻

Phase 8: Automations and Insights

Goal: Add smart summaries.

Requirements:

* Weekly review
* Daily mission
* Gym insights
* Movie recommendations
* Collection value changes
* Optional PDF reports

⸻

12. Database Tables

Initial tables to consider:

profiles
tasks
movies
movie_ratings
movie_watchlist
workout_routines
exercises
workout_logs
body_weight_logs
collection_items
collection_price_snapshots
mission_logs
automation_reports

Database should be implemented only after the UI and core module logic are working.

⸻

13. General Development Rules

Cursor should follow these rules:

1. Do not build all modules at once.
2. Work one phase at a time.
3. Use mock data before adding APIs.
4. Keep components reusable.
5. Keep page files thin.
6. Use TypeScript types.
7. Avoid hardcoding large data directly inside page components.
8. Use clean folder organization.
9. Prioritize working UI first.
10. Add APIs only when the corresponding module is stable.
11. Keep the app responsive.
12. Maintain a professional mission-control design style.
13. Ask before making major architectural changes.
14. Avoid premature optimization.
15. Avoid unnecessary dependencies.

⸻

14. Definition of MVP

The first MVP of RHub should include:

* Working app shell
* Dashboard
* Sidebar navigation
* Dark mode
* Tasks module with localStorage
* Placeholder pages for Gym, Movies, Collections, Space, and Settings
* Mock cards on the dashboard
* Clean reusable architecture

The MVP does not need:

* Authentication
* Real database
* External APIs
* AI features
* Advanced analytics
* Full automation engine

⸻

15. Success Criteria

The MVP is successful when:

1. The app runs locally without errors.
2. Navigation works across all main modules.
3. Dashboard displays useful mock data.
4. Tasks can be created, edited, completed, filtered, and deleted.
5. The UI is clean, responsive, and consistent.
6. The codebase is easy to expand.
7. Future modules have clear placeholder routes.
8. The project feels like a real personal command center.

⸻

16. Project Personality

RHub should feel like:

* A dashboard
* A cockpit
* A mission planner
* A personal analytics hub
* A private productivity system

It should not feel like:

* A generic TODO app
* A messy hobby project
* A random collection of pages
* A public social network
* A bloated enterprise app

⸻

17. Initial Cursor Instruction

When starting this project, Cursor should first read this PRD and then implement Phase 1 only.

Cursor should not implement future phases unless explicitly asked.

First implementation target:

Phase 1: Base App Shell