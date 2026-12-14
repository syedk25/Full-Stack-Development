# useReducer

1. It is alternative hook to ustate to manage complex state logic

2) dispatch()  -->  reducer()  -->  state

# How it work

1) Declaration

```JSX
  const [state, dispatch] = useReducer(reducer, { count: 0 });
```

	1) state : current value

	2) dispatch : function to send action object to reducer function

	3) reducer : function that decide how to change the state

	4) { count:0} : optional , initial value

2) the dispatch function  call reducer funcion , by sending action object.

```JSX
let action={ type:"vlaue-1", payLoad:"optional-value"}
```

```jsx
 <button onClick={() => 
   dispatch({ type: "increament" })} > Increment
 </button>
```

3) The Reducer function by default  accept ( state, action ) objects, decide how to change the state based on the value received.

```jsx
function reducer(state, action) {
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
```
