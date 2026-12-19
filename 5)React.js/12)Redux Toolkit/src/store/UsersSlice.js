import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// createAsyncThunk runs this async function and creates pending, fulfilled,
// and rejected actions for the request.
export const fetchUsers = createAsyncThunk(
  // Redux uses this prefix to form action types like "users/fetchUsers/pending".
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      // fetch waits for the server response; response.json() reads its JSON body.
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      // fetch does not reject for HTTP errors such as 404, so check the status.
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const users = await response.json();

      if (!Array.isArray(users)) {
        throw new Error("The API returned an unexpected response.");
      }

      // The returned value becomes action.payload in the fulfilled reducer.
      return users;
    } catch (error) {
      // Pass a readable message to the rejected reducer instead of a raw error.
      return rejectWithValue(
        error instanceof Error ? error.message : "Could not fetch users.",
      );
    }
  },
);

const usersSlice = createSlice({
  name: "users",
  // idle means no request has been made yet.
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  // These handlers respond to actions created by fetchUsers, not local reducers.
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        // Clear an old error when a new request starts.
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        // Save the successful result from the thunk's return value.
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        // rejectWithValue sets payload; action.error is the fallback.
        state.status = "failed";
        state.error = action.payload ?? action.error.message;
      });
  },
});

export default usersSlice.reducer;
