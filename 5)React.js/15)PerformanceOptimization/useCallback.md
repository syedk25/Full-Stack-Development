# useCallback

Problem;

if you pass the function to child component, even it wrapped by React.memo the child still rerenders,

( In react each render create new reference even the value same when you compare it return false )

Because the function reference is new each time.

Solution;

useCallback return same function reference unless  it depency change

```JSX
const memoizedFunction=useCallback(()=>{Disp()},[dependency])
```

```JSX
function handleClick()
{
  React.useCallback(()=>{
  	console.log("Clicked")
  },[])
}
```

```JSX
<Child onClick={handleClick} />
```

```JSX
// Even the parent rerender, child component receive same reference
function Child({onClick})
{
  
}
```
