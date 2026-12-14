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

2) Create store.js ; ( it keeps final results )

```JSX
// src/app/store.js
import { configureStore } from '@reduxjs/toolkit'; 
import counterSlice from '../features/counter/counterSlice'; // import slice

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
```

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
  // 1. Read data from the store
  const count = useSelector((state) => state.counter.value);
  
  // 2. Get the dispatch function
  const dispatch = useDispatch();
  const [incrementAmount, setIncrementAmount] = useState('5');

  return (
    <div>
      <h2>Count: {count}</h2>
    
      {/* Dispatch basic actions */}
      <button onClick={() => dispatch(increment())}>
        +1
      </button>
      <button onClick={() => dispatch(decrement())}>
        -1
      </button>

      {/* Dispatch an action with a payload */}
      <div>
        <input
          type="number"
          value={incrementAmount}
          onChange={(e) => setIncrementAmount(e.target.value)}
        />
        <button onClick={() => dispatch(incrementByAmount(Number(incrementAmount) || 0))}>
          Add Amount
        </button>
      </div>
    </div>
  );
}
```

**`useSelector((state) => state.counter.value)`** extracts the specific piece of data .

**`dispatch(increment())`** sends the action object  to the Redux store.

**`incrementByAmount(Number(incrementAmount))`** passes the argument directly into `action.payload` inside your reducer.
