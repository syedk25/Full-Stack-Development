# Hooks

1. Special functions to use react features;

##### 1) useState();

1. used to store dynamic data locally
2. ```WebAssembly
   const[count,setCount]=useState(0);
   ```
3. (0) : initial value
4. count : state, that contain value
5. setCount : function to update the state
6. ```WebAssembly
   { () => setCount((count) => count + 1) }
   ```
