import { useDispatch, useSelector } from "react-redux";
import { increaseScore } from "./store/ScoreSlice";
import { resetScore } from "./store/scoreActions";

function ExtraReducersExample() {
  const dispatch = useDispatch();
  const score = useSelector((state) => state.score.value);

  return (
    <section
      className="counter-section"
      aria-labelledby="extra-reducers-heading"
    >
      <h2 id="extra-reducers-heading">extraReducers example</h2>
      <p className="counter-value">Score: {score}</p>
      <p>
        Increase is defined in the slice. Reset is a separate action handled by
        <code> extraReducers</code>.
      </p>
      <div className="counter-buttons">
        <button type="button" onClick={() => dispatch(increaseScore())}>
          Increase score
        </button>
        <button type="button" onClick={() => dispatch(resetScore())}>
          Reset score
        </button>
      </div>
    </section>
  );
}

export default ExtraReducersExample;
