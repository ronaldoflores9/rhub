import {
  Dumbbell,
  Film,
  Boxes,
  Rocket,
  CalendarCheck,
  Flame,
  TrendingUp,
} from "lucide-react";

import type { DashboardCard, DashboardMetric } from "@/types/dashboard";

/*
  Mock data for the modules that aren't wired up yet (gym, movies, collections,
  space, reviews). Task data is now live from localStorage via <TodayTasks />,
  so task metrics/cards live there rather than here. No database, no APIs.
*/

export const DASHBOARD_METRICS: DashboardMetric[] = [
  {
    id: "gym-week",
    label: "Workouts / Week",
    value: "4",
    delta: "+1 vs last week",
    trend: "up",
    icon: TrendingUp,
  },
  {
    id: "streak",
    label: "Current Streak",
    value: "12 days",
    delta: "Personal best: 18",
    trend: "up",
    icon: Flame,
  },
  {
    id: "collection-value",
    label: "Collection Value",
    value: "$4,820",
    delta: "+$140 this month",
    trend: "up",
    icon: TrendingUp,
  },
];

export const DASHBOARD_CARDS: DashboardCard[] = [
  {
    id: "gym-progress",
    title: "Gym Progress",
    subtitle: "Push / Pull / Legs split",
    href: "/gym",
    icon: Dumbbell,
    items: [
      { id: "g1", primary: "Bench Press", secondary: "Last: 3 x 8 @ 155 lb", meta: "+5 lb" },
      { id: "g2", primary: "Body Weight", secondary: "Trending down", meta: "178 lb" },
      { id: "g3", primary: "Weekly Volume", secondary: "Upper body", meta: "+8%" },
    ],
  },
  {
    id: "movie-recommendation",
    title: "Movie Recommendation",
    subtitle: "Based on your 5-star sci-fi",
    href: "/movies",
    icon: Film,
    items: [
      { id: "m1", primary: "Arrival", secondary: "Sci-Fi · Drama", meta: "Match 94%" },
      { id: "m2", primary: "Interstellar", secondary: "Sci-Fi · Adventure", meta: "Match 91%" },
      { id: "m3", primary: "The Martian", secondary: "Sci-Fi · Survival", meta: "Match 88%" },
    ],
  },
  {
    id: "collection-value",
    title: "Collection Value",
    subtitle: "Invested $4,200 · Now $4,820",
    href: "/collections",
    icon: Boxes,
    items: [
      { id: "c1", primary: "Trading Cards", secondary: "12 items", meta: "$2,100" },
      { id: "c2", primary: "Sneakers", secondary: "6 items", meta: "$1,540" },
      { id: "c3", primary: "Electronics", secondary: "4 items", meta: "$1,180" },
    ],
  },
  {
    id: "space-daily-brief",
    title: "Space Daily Brief",
    subtitle: "Mock feed · APIs come later",
    href: "/space",
    icon: Rocket,
    items: [
      { id: "s1", primary: "Falcon 9 · Starlink", secondary: "Next launch", meta: "T-2d" },
      { id: "s2", primary: "APOD: Carina Nebula", secondary: "Image of the day", meta: "New" },
      { id: "s3", primary: "TWR calculator", secondary: "Rocketry tools", meta: "Ready" },
    ],
  },
  {
    id: "weekly-review",
    title: "Weekly Review",
    subtitle: "Auto-summary preview",
    href: "/dashboard",
    icon: CalendarCheck,
    items: [
      { id: "w1", primary: "Tasks completed", secondary: "This week", meta: "18" },
      { id: "w2", primary: "Workouts logged", secondary: "On target", meta: "4 / 4" },
      { id: "w3", primary: "Movies watched", secondary: "Avg rating 4.2", meta: "3" },
    ],
  },
  {
    id: "personal-streaks",
    title: "Personal Streaks",
    subtitle: "Consistency tracker",
    href: "/dashboard",
    icon: Flame,
    items: [
      { id: "p1", primary: "Daily tasks", secondary: "Active streak", meta: "12d" },
      { id: "p2", primary: "Gym attendance", secondary: "Active streak", meta: "5d" },
      { id: "p3", primary: "Reading", secondary: "Active streak", meta: "9d" },
    ],
  },
];
