import { useState, type FormEvent } from "react";

import { useAppDispatch } from "../../hooks/useRedux";
import { addHabit, type Habit } from "../../store/reducers/habit-Slice";

type FrequencyType = Pick<Habit, "frequency">["frequency"];

export const useAddHabitForm = () => {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<FrequencyType>("daily");
  const [snackBar, setSnackBar] = useState({
    show: false,
    message: "",
  });

  const dispatch = useAppDispatch();

  const handleResetForm = () => {
    setName("");
    setFrequency("daily");
  };

  const handleAddHabit = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setSnackBar((prev) => ({
        ...prev,
        show: true,
        message: "Please add a habit name to proceed.",
      }));
      return;
    }

    dispatch(
      addHabit({
        name: name.trim(),
        frequency,
      })
    );
    handleResetForm();
  };

  const closeSnackBar = () => {
    setSnackBar((prev) => ({
      ...prev,
      show: false,
    }));
  };

  return {
    name,
    setName,
    frequency,
    setFrequency,
    handleAddHabit,
    snackBar,
    closeSnackBar,
  };
};
