import { createAction } from "@reduxjs/toolkit";

// Create an action outside the slice that will handle it.
export const resetScore = createAction("score/resetScore");
