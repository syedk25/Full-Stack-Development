import "./App.css";
import MyButton from "./Components/EventHandling";
import { LoginForm } from "./Components/UseStateHook";
import Timer from "./Components/UseEffectiveHook";

function App() {
  return (
    <div className="App">
      <MyButton />
      <LoginForm />
      <Timer />
    </div>
  );
}

export default App;
