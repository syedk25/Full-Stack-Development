# useEffect

1) used to handle side effects ( Api requests, fetching data, subscriptions)

Types;

1. useEffect is called after every render

```jsx
useEffect(() => {
    console.log("only one callBack function:useEffect is called after every render")
  })
```

2) useEffect is called only when state changes

```jsx
useEffect(() => {
    console.log("callback function with state : useEffect is called only when count-1 changes")
  }, [state])
```

3) useEffect is called only once, ( when the component is mounted )

```JavaScript
const [count,setCount]=useState();

useEffect(() => {
    const timer= setInterval(()=>{setCount(count => count++)},1000)
    return () => clearInterval(timer)
  }, [])
```

4) useEffect with cleanup function

	--> Return cleanup function from useEffect to clean up effects.

	--> Runs before component unmounts or before the effect runs again.

	--> Great for clearing timers, canceling requests or removing event listeners.

```JSX
useEffect(()={
  const timer = setInterval( () => {
    console.log("Running...");
  }, 1000);

  return () => {
    cleanInterval(timer);
    console.log("cleanup : Timer Cleaned");
  }; 
},[]);
```

...
