import { createSlice } from "@reduxjs/toolkit";
import { resetScore } from "./scoreActions";

const scoreSlice = createSlice({
  name: "score",
  initialState: { value: 0 },
  reducers: {
    // Actions in reducers are automatically created as scoreSlice.actions.
    increaseScore: (state) => {
      state.value += 1;
    },
  },
  // extraReducers handles actions that were created outside this slice.
  extraReducers: (builder) => {
    builder.addCase(resetScore, (state) => {
      state.value = 0;
    });
  },
});

export const { increaseScore } = scoreSlice.actions;
export default scoreSlice.reducer;
