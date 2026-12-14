## List Rendering;

1. Process of dynamically creating UI elements.
2. from arrays of object


```jsx
import "./App.css";
import Item from "./components/Iitem";

function App() {
  let items = [{ id: 1, name: "apple" },{ id: 2, name: "orange" },{ id: 3, name: "mango" }];
  return 
    <div>
  		{items.map((item)=>(<Item item={item}/>))}
  	</div>;
}

export default App;
```


```jsx
function item({ item }) {
  return (
    <div>
      <h1>id : {item.id}</h1>
      <h2>name : {item.name}</h2>
    </div>
  );
}

export default item;
```
