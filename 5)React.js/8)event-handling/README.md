# Event handling

> every event always send event object to it's handler function by browser.

#### Some events;

onClick(),onChange(),onSubmit()

1) if argumens use  arrow function ( ) => { }     : onClick( () = { sayHello( name ) } )
2) if no arguments use function name only     : onClick = { sayHello }

##### Event Object

```WebAssembly
<button onClick={handleClick}>click</button>

function handleClick(event){
	console.log(event.name);
    console.log(event.target);
}
```

##### Handling Input changes

```WebAssembly
const[value,setValue]=useState();

<input type="text" value={value} onChange={(event) => {event.target.value}}/>
```

##### Handling Form submission

```WebAssembly
<form onSubmit={(event)=>{event.preventDefault();}}
	<input type="submit" name="Click to Submit"/>
</form>
```

> Always call the preventDefault( ); to Stop browser reloading behaviour

##### Handling Form inputs

```jsx
 function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

<input type="text"	name="username"  value={form.username}
       onChange={handleChange}   placeholder="Username" />
  
<input type="password"  name="password" value={form.password}
        onChange={handleChange}  placeholder="Password"/>
```
