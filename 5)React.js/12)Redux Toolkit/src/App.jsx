import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByValue } from "./store/CounterSlice";
import ExtraReducersExample from "./ExtraReducersExample.jsx";
import Users from "./Users.jsx";

function App() {
  const count = useSelector((state) => state.count.value);
  const dispatch = useDispatch();

  return (
    <main className="app-shell">
      <h1>Redux Toolkit</h1>

      <section className="counter-section" aria-labelledby="counter-heading">
        <h2 id="counter-heading">Counter example</h2>
        <p className="counter-value">Count: {count}</p>
        <div className="counter-buttons">
          <button type="button" onClick={() => dispatch(increment())}>
            +1
          </button>
          <button type="button" onClick={() => dispatch(decrement())}>
            -1
          </button>
          <button type="button" onClick={() => dispatch(incrementByValue(5))}>
            +5
          </button>
        </div>
      </section>

      <ExtraReducersExample />
      <Users />
    </main>
  );
}

export default App;
