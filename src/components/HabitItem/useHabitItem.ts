import { useMemo, useState } from "react";
import {
  removeHabit,
  toggleHabitCompletion,
  type Habit,
} from "../../store/reducers/habit-Slice";
import { useAppDispatch } from "../../hooks/useRedux";

export const useHabitItem = (item: Habit) => {
  const dispatch = useAppDispatch();
  const today = new Date().toDateString();
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    message: "",
  });

  const isCompleted = useMemo(
    () => item.completedDates.includes(today),
    [item.completedDates, today]
  );

  const handleToggleHabitCompletion = () => {
    dispatch(toggleHabitCompletion({ id: item.id, date: today }));
  };

  const handleOpenDeleteDialog = () => {
    setDeleteDialog((prev) => ({
      ...prev,
      open: true,
      message: `Are you sure you want to remove the habit "${item.name}"?`,
    }));
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialog((prev) => ({
      ...prev,
      open: false,
      message: "",
    }));
  };

  const handleRemoveHabit = () => {
    dispatch(removeHabit(item.id));
    handleCloseDeleteDialog();
  };

  const getStreak = useMemo(() => {
    let streak = 0;
    const currentDate = new Date();

    while (true) {
      const dateString = currentDate.toDateString();
      if (item.completedDates.includes(dateString)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [item.completedDates]);

  return {
    isCompleted,
    handleToggleHabitCompletion,
    handleOpenDeleteDialog,
    deleteDialog,
    handleCloseDeleteDialog,
    handleRemoveHabit,
    getStreak,
  };
};
