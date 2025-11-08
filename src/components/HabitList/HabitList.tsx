import { Warning } from "@mui/icons-material";
import { Box, Divider, Paper, Typography } from "@mui/material";
import { useAppSelector } from "../../hooks/useRedux";
import { HabitItem } from "../HabitItem";
import { Fragment } from "react/jsx-runtime";

export const HabitList = () => {
  const { habits, isLoading } = useAppSelector((state) => state.habits);

  if (habits.length === 0 && !isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 1,
          mt: 4,
        }}
      >
        <Warning
          color="warning"
          sx={{
            fontSize: "1.3rem",
          }}
        />
        <Typography variant="h6" align="center" color="warning" sx={{}}>
          No habits found
        </Typography>
      </Box>
    );
  }

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
      }}
    >
      <Typography variant="h6">Your Habits</Typography>
      <Divider sx={{ my: 2 }} />
      {habits.map((habit, index) => (
        <Fragment key={habit.id}>
          <HabitItem habit={habit} />
          {index !== habits.length - 1 && <Divider sx={{ my: 2 }} />}
        </Fragment>
      ))}
    </Paper>
  );
};
