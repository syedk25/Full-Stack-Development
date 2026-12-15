# React.memo

1. prevent unneccessary re-renders of  child components
1. when parent component rerender , by default the child components also rerender, it solve this problem

1. the child component only rerender if the props changed.

# How it work

1. wrap child component with React.memo()

```JSX
const child=React.memo(
	function child({name}){
      console.log("child redered")
    	return <h2>Hello, {nanme}</h2>
    }
)
```

```JSX
export default function parent() {
  const[count,setCount]=useState(0);
  return
    <div>
      <button onClick={()={setCount(count+1)}}> + </button>
      <Child name="k.syed"/>
  	</div>
}
```
