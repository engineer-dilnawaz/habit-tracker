import {
  createAsyncThunk,
  createSlice,
  nanoid,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { HABITS_MOCK } from "../../mocks";

export type Habit = {
  id: string;
  name: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  createdAt: string;
};

type ToggleHabitCompletionPayload = {
  id: Habit["id"];
  date: string;
};

type HabitState = {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;
};

export const fetchHabits = createAsyncThunk("habits/fetchHabits", async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return HABITS_MOCK;
});

const initialState: HabitState = {
  habits: [],
  isLoading: false,
  error: null,
};

const habitSlice = createSlice({
  name: "habit",
  initialState,
  reducers: {
    addHabit: {
      reducer: (state, action: PayloadAction<Habit>) => {
        state.habits.push(action.payload);
      },
      prepare: (habit: Pick<Habit, "name" | "frequency">) => {
        return {
          payload: {
            ...habit,
            id: nanoid(),
            completedDates: [],
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    removeHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter(
        (habit) => habit.id !== action.payload
      );
    },
    toggleHabitCompletion: (
      state,
      action: PayloadAction<ToggleHabitCompletionPayload>
    ) => {
      const habit = state.habits.find(
        (habit) => habit.id === action.payload.id
      );

      if (habit) {
        const index = habit.completedDates.indexOf(action.payload.date);

        if (index !== -1) {
          habit.completedDates.splice(index, 1);
        } else {
          habit.completedDates.push(action.payload.date);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchHabits.fulfilled, (state, action) => {
        state.isLoading = false;
        state.habits = action.payload;
      })
      .addCase(fetchHabits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch habits";
      });
  },
});

export const { addHabit, removeHabit, toggleHabitCompletion } =
  habitSlice.actions;
export default habitSlice.reducer;
