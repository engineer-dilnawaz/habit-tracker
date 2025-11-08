import { Container, Typography } from "@mui/material";
import { AddHabitForm, HabitList, HabitStats } from "./components";

function App() {
  return (
    <Container
      maxWidth="md"
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Typography variant="h4" component="h1" align="center">
        Habit Tracker App
      </Typography>

      <AddHabitForm />

      <HabitList />

      <HabitStats />
    </Container>
  );
}

export default App;
