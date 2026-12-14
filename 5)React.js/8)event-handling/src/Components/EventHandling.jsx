import { useState } from "react";

export default function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }
  function sayHello(name) {
    alert(`Hello, ${name}!`);
  }
  return (
    <>
      {/* if no argument => only reference  */}
      <button
        style={{ marginTop: "29vh", color: "green" }}
        onClick={handleClick}
      >
        Clicked {count} times
      </button>

      {/* if argument => specify arrow function*/}
      <button onClick={() => sayHello("syed")}>say Hello</button>

      {/* if you not specify arrow function and just call like sayHell0("syed")
      that call automatically when load unlimitedly and not work when you click*/}
      {/* the below is wrong and cause error */}
      {/* <button onClick={sayHello("")}>{"!()=>"}</button> */}
    </>
  );
}
