import { nanoid } from "@reduxjs/toolkit";
import type { Habit } from "../store/reducers/habit-Slice";

export const HABITS_MOCK: Habit[] = [
  {
    id: nanoid(),
    name: "Read a book",
    frequency: "daily",
    completedDates: [],
    createdAt: new Date().toDateString(),
  },
  {
    id: nanoid(),
    name: "Go to the gym",
    frequency: "weekly",
    completedDates: [new Date().toDateString()],
    createdAt: new Date().toDateString(),
  },
];
