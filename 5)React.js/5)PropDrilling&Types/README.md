## PropDrilling

1. passing props to many levels
2. not recommended , ti makes components static and dependent

## PropsTypes

```WebAssembly
npm install prop-types
```

1. used to validate the props.
2. old way , helps to catch bugs & show warnings inside the console

## common validators

```WebAssembly
PropsTypes.string    // verify it's String
PropsTypes.number	 // verify it's number
PropsTypes.bool		 // verify it's boolean
PropsTypes.func      // verify it's function
PropsTypes.array     // verify it's array
PropsTypes.node      // Anything that can be rendered
PropsTypes.shape({...}) // object with specific set of  keys and types
.isRequired     // chained to any validator to make it manditory
```
