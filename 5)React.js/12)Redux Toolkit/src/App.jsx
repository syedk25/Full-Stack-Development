import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByValue } from "./store/CounterSlice";

function App() 
{
  let count = useSelector((state) => state.count.value); // READ

  const dispatch = useDispatch(); // GET dispatch function to SEND ACTIONS

  return (
    <div>
      <h1>Count {count}</h1>        {/* UPDATE */}
      <button  onClick={() => {  dispatch(increment());}} > +  </button> {" "}
      <button onClick={() => { dispatch(decrement());  }}> - </button>{" "}
      <button onClick={() => { dispatch(incrementByValue(5)) }} > +5 </button>
    </div>
  );
} 
export default App;
