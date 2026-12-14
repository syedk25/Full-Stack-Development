## Props;

1. input passed into components.
2. it make components dynamic and reusable.


```jsx
import "./App.css";
import Content from "./Components/Content.jsx";
import Footer from "./Components/Footer.jsx";
import Header from "./Components/Header.jsx";

function App() {
  let user = { id: 1, name: "don" };  // object
  return (
    <div className="flex flex-col   h-screen">
      <Header user={user}/>  // object passed to component
      <Content user={user}/> // object passed to component
      <Footer />
    </div>
  );
}

export default App;
```


```jsx
function Header({ user}) { // exact name used to receive props
  return (
    <div className="flex  bg-blue-400 p-4 flex-row justify-between h-8 items-center ">
      <div>Learn React</div>
      <h6 className="border-2 rounded-full w-7 h-7">{user.name.charAt(0)}</h6>
    </div>
  );
}

export default Header;
```


```jsx
 
function Content({user:{name,id}}) {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <h1>User Id : {id}</h1>
       <h1>User Name : {name}</h1>
    </div>
  );
}

export default Content;
```


```jsx
import React from 'react'

function Footer() {
  return (
    <div className='p-2 bg-blue-400'>Footer</div>
  )
}

export default Footer
```
