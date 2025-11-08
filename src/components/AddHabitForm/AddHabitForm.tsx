import { Fragment } from "react/jsx-runtime";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  TextField,
} from "@mui/material";

import { useAddHabitForm } from "./useAddHabitForm";

export const AddHabitForm = () => {
  const {
    name,
    setName,
    frequency,
    setFrequency,
    handleAddHabit,
    snackBar,
    closeSnackBar,
  } = useAddHabitForm();

  return (
    <Fragment>
      <Paper elevation={2} sx={{ p: 2 }}>
        <form onSubmit={handleAddHabit}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <TextField
              label="Habit Name"
              placeholder="Enter habit name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <FormControl>
              <InputLabel>Frequency</InputLabel>
              <Select
                value={frequency}
                label="Frequency"
                onChange={(e) => setFrequency(e.target.value)}
              >
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
              </Select>
            </FormControl>

            <Button type="submit" variant="contained" color="primary">
              Add Habit
            </Button>
          </Box>
        </form>
      </Paper>

      <Snackbar
        open={snackBar.show}
        onClose={closeSnackBar}
        message={snackBar.message}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        action={
          <Button color="info" size="medium" onClick={closeSnackBar}>
            Close
          </Button>
        }
      />
    </Fragment>
  );
};
