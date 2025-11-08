import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { fetchHabits } from "../../store/reducers/habit-Slice";

export const useHabitStats = () => {
  const { habits, isLoading, error } = useAppSelector((state) => state.habits);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchHabits());
  }, [dispatch]);

  const completedHabitsToday = useMemo(() => {
    return habits.filter((habit) =>
      habit.completedDates.includes(new Date().toDateString())
    ).length;
  }, [habits]);

  const getLongestStreak = useMemo(() => {
    return habits.reduce((max, habit) => {
      return Math.max(max, habit.completedDates.length);
    }, 0);
  }, [habits]);

  const totalHabits = useMemo(() => {
    return habits.length;
  }, [habits]);

  return {
    completedHabitsToday,
    getLongestStreak,
    isLoading,
    error,
    totalHabits,
  };
};
