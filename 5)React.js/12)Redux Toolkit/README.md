# Redux Toolkit

1. Used to advance state management

```WebAssembly
npm install @reactjs/toolkit reat-redux
```

* `@reduxjs/toolkit` :  Installs library for creating stores, slices, and handling state logic.
* **`react-redux`** : connect your Redux store to React components

# How it work

1. Create slice.js ; ( contain rules to change the state )

```JSX
import { createSlice } from '@reduxjs/toolkit';
 
export const counterSlice = createSlice({
  name: 'counter',
  initialState:{value : 0}
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

// Export functions, so you can access it from anywhere
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Export the reducer to register it in the store
export default counterSlice.reducer;
```

	name : Name of the state

	initialState : initial Value of state

	reducers : functions to update state

	counterSlice.actions : ReduxToolkit automatically generate this object, it contain all functions

	counterSlice.reducer : it is the slice, to import in store

2) Create store.js ; ( it keeps final results )

```JSX
// src/app/store.js
import { configureStore } from '@reduxjs/toolkit'; 
import counterSlice from '../features/counter/counterSlice'; // import slice

export const store = configureStore({
  reducer: {
    counter: counterSlice,  // attach to store
  },
});
```

		counter : name of the slice you fix

		counterSlice : exported slice name

3) Connect redux-toolkit & react

```JSX
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

4) Access from components

```JSX
// src/features/counter/Counter.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByAmount } from './counterSlice';

export function Counter() {
// 1. Read from store.   | whole redux store| slice |state 
  const count = useSelector((state) => state.counter.value);
  
  // 2. Get the dispatch function
  const dispatch = useDispatch();
  const [incrementAmount, setIncrementAmount] = useState('5');

  return (
    <div>
      <h2>Count: {count}</h2>
  
      {/* Dispatch basic actions */}
      <button onClick={() => dispatch(increment())}> +1 </button>
      <button onClick={() => dispatch(decrement())}> -1 </button>

      {/* Dispatch an action with a payload */}
      <div>
        <input type="number" value={incrementAmount}
          onChange={(e) => setIncrementAmount(e.target.value)} />
      
        <button onClick={() => dispatch(incrementByAmount(Number(incrementAmount) || 0))}>
          Add Amount
        </button>
      </div>
    </div>
  );
}
```


.....

## Async API requests with `createAsyncThunk`

`createAsyncThunk` runs an asynchronous task (for example, `fetch`) and
automatically dispatches lifecycle actions:

- `pending`: the request has started.
- `fulfilled`: the request succeeded; its returned value is in `action.payload`.
- `rejected`: the request failed; the error is in `action.payload` when using
  `rejectWithValue`, or otherwise in `action.error`.

This project includes a working example that fetches users from JSONPlaceholder.
Click **Fetch users** in the app to see each state and the returned user list.

The flow is:

1. `src/store/UsersSlice.js` defines `fetchUsers` with `createAsyncThunk`.
2. Its `extraReducers` update `status`, `data`, and `error` for each lifecycle
   action.
3. `src/store/store.js` registers the users reducer under `state.users`.
4. `src/Users.jsx` dispatches `fetchUsers()` and renders the matching UI state.

Use the same pattern for another API: replace the URL and shape the returned
data, then update the slice's initial state and component to match that data.

## Separate actions with `extraReducers`

This is a separate, non-async example. It shows a slice reacting to an action
created outside that slice:

1. `src/store/scoreActions.js` creates and exports `resetScore` with
   `createAction`.
2. `src/store/ScoreSlice.js` defines `increaseScore` in `reducers`, but handles
   the external `resetScore` action in `extraReducers`.
3. `src/ExtraReducersExample.jsx` dispatches both actions and displays the score.

Use `reducers` for actions that belong to a slice; Redux Toolkit creates their
action creators for you. Use `extraReducers` when a slice needs to respond to an
action created elsewhere. `extraReducers` handles actions but does not create
action creators.
