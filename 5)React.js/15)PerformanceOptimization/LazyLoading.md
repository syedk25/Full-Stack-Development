# Lazy Loading

Reduce the initial  bundle size for loading component, by

 load only the needed components

( when you start app you don't need admin pannel and many components )

Use this All components except Home page and loging page ( the first page of the website )

# How it Works

it's achieved by using ( lazy, suspense ) hook

```JSX
import {lazy,suspense} from React;
```

```JSX
const About=lazy(()=> import("./about"))
```

```JSX
export default function App(){
  return(
    <div>
      <h1>My app</h1>
      <suspense fallback={<div>Loading...</div>}>
      	<About/>
      </suspense>
      <Routes>
        <Route path="/" element={<Home/>}>
        <Route path="/about" element={<About/>}
      </Routes>
    </div>
  )
}
```
