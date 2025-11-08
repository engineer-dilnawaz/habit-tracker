import { CheckCircle, CheckCircleOutline, Delete } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  LinearProgress,
  Typography,
} from "@mui/material";
import { Fragment } from "react/jsx-runtime";
import type { Habit } from "../../store/reducers/habit-Slice";
import { useHabitItem } from "./useHabitItem";

type HabitItemProps = {
  habit: Habit;
};

export const HabitItem = ({ habit }: HabitItemProps) => {
  const {
    isCompleted,
    deleteDialog,
    handleToggleHabitCompletion,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleRemoveHabit,
    getStreak,
  } = useHabitItem(habit);

  return (
    <Fragment>
      <Box>
        <Grid container alignItems="center">
          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
          >
            <Typography variant="h6">{habit.name}</Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{
                textTransform: "capitalize",
              }}
            >
              {habit.frequency}
            </Typography>
          </Grid>

          <Grid
            size={{
              xs: 12,
              sm: 6,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                justifyContent: "flex-end",
                gap: 1,
                mt: {
                  xs: 1,
                  sm: 0,
                },
              }}
            >
              <Button
                sx={{
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
                variant="outlined"
                color={isCompleted ? "success" : "primary"}
                startIcon={
                  isCompleted ? <CheckCircle /> : <CheckCircleOutline />
                }
                onClick={handleToggleHabitCompletion}
              >
                <Typography variant="caption">
                  {isCompleted ? "Completed" : "Mark as complete"}
                </Typography>
              </Button>
              <Button
                sx={{
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={handleOpenDeleteDialog}
              >
                <Typography variant="caption">Remove habit</Typography>
              </Button>
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
            Streak: {getStreak} days
          </Typography>

          <LinearProgress
            variant="buffer"
            color="info"
            value={(getStreak / 30) * 100}
          />
        </Box>
      </Box>

      <Dialog
        open={deleteDialog.open}
        fullWidth
        onClose={handleCloseDeleteDialog}
        draggable={false}
      >
        <DialogTitle variant="h6">Delete Habit</DialogTitle>
        <DialogContent>
          <DialogContentText>{deleteDialog.message}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseDeleteDialog}
            color="primary"
            variant="text"
            size="medium"
          >
            Cancel
          </Button>
          <Button
            onClick={handleRemoveHabit}
            color="error"
            variant="text"
            size="medium"
            startIcon={<Delete />}
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
};
