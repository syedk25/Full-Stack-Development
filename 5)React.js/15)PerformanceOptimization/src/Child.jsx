import React from "react";

const Child = React.memo(function Child({ name }) {
  console.log("child rendered");
  return <h2>Hello, {name}</h2>;
});

export default Child;
