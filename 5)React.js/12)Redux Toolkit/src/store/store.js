import { configureStore } from "@reduxjs/toolkit";
import { CounterSlice } from "./CounterSlice";
import scoreReducer from "./ScoreSlice";
import usersReducer from "./UsersSlice";

export const store = configureStore({
  reducer: {
    count: CounterSlice.reducer,
    // This key makes the score state available as state.score.
    score: scoreReducer,
    // This key determines where the users slice is available: state.users.
    users: usersReducer,
  }
});
