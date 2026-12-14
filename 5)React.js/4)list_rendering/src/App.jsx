import "./App.css";
import Item from "./components/Iitem";

function App() {
  let items = [{ id: 1, name: "apple" },{ id: 2, name: "orange" },{ id: 3, name: "mango" }];
  return  <div className="flex items-start gap-2 p-4 m-4 h-screen">
  {items.map((item)=>(<Item item={item}/>))}
  </div>;
}

export default App;
