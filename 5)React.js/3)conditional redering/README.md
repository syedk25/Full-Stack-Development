## Conditional Rendering;

1. display the different UI/execute based on the condition

## Types;

1. logical ( && )
2. ternary ( (condition) ? (if true) : (if false) ; )
3. switch ( multipe condition )

```jsx
import React from "react";

function Content() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="flex-1 flex justify-center items-center flex-col gap-2 text-2xl">
      <h1>Click to Unlock Rewards</h1>
      <button
        className="bg-rose-500 py-4 px-6 rounded"
        onClick={() => {
          setCount((previousCount) => previousCount + 1);
        }}
      >
        Click Me! : {count}
      </button>

      {/* using logical */}
      {count == 0 && <p>Start Click! To unlocked Rewards! 🎁</p>}

      {/* using ternary */}
      {count != 0 &&
        (count < 10 ? <>You are doing well!</> : <> Keep Going!</>)}

      {/* using switch  */}
      <h1>
        {() => {
          /* using switch  */
          {
            switch (true) {
              case count < 5:
                return "Beginner Level! 🙃";
              case count < 10:
                return "Intermediate Level! 🤗";
              case count < 20:
                return "Master Level! 🤯";
              default:
                return "All levels completed! 🎉";
            }
          }
        }}
      </h1>
    </div>
  );
}

export default Content;
```
