import {
  Alert,
  Divider,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";
import { useHabitStats } from "./useHabitStats";

export const HabitStats = () => {
  const {
    completedHabitsToday,
    getLongestStreak,
    totalHabits,
    isLoading,
    error,
  } = useHabitStats();

  if (isLoading) {
    return <LinearProgress />;
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        <Typography variant="body1">{error}</Typography>
      </Alert>
    );
  }

  return (
    <Paper elevation={2} sx={{ p: 2 }}>
      <Typography variant="h6">Habit Statistics</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant="body1">Total habits: {totalHabits}</Typography>
      <Typography variant="body1">
        Total completed habits today: {completedHabitsToday}
      </Typography>
      <Typography variant="body1">
        Longest streak: {getLongestStreak}
      </Typography>
    </Paper>
  );
};
