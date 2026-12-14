import { useReducer } from "react";
import "./App.css";
import Form from "./Form";

function App() {
  function reducer(state, action) {
    console.log(state, action);
    switch (action.type) {
      case "increament":
        return { ...state, count: state.count + 1 };
      case "decrement":
        return { ...state, count: state.count - 1 };
      case "reset":
        return { ...state, count: 0 };
      default:
        throw new Error();
    }
  }

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <Form />
      <section id="center">
        <h1>Use Reducer Hook</h1>

        <span className="counter">{state.count}</span>

        <button
          className="counter"
          onClick={() => dispatch({ type: "increament" })}
        >
          Increment
        </button>
        <button
          className="counter"
          onClick={() => dispatch({ type: "decrement" })}
        >
          Decrement
        </button>
        <button className="counter" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </section>
    </>
  );
}

export default App;
