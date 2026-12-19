# useMemo

prevent unnecessary rerenders of the value

It only recompute the value when it's dependency changes

```JSX
const memoizedValue=useMemo(()=> { sum(a,b) },[a,b])
```

> ()=>{ sum(a,b) } : it return value

> [a,b] : if any of one changed , the function run again
