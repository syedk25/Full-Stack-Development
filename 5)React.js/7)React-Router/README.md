# 🛤 What is React Router?

1. React Router is a library for  handling navigations in react App without reloading page
2. ```WebAssembly
   npm install react-router-dom
   ```

## 🛤 How It Works (Step by Step)

1. Wrap App with BrowserRouter
   ```JavaScript
   import { BrowserRouter } from "react-router-dom";

   <BrowserRouter>
     <App/>
   <BrowserRouter/>
   ```

<BrowserRouter>
  <App />
</BrowserRouter>

- BrowserRouter is a controller.
- It decides which component to show.
- It wraps ( Routes, Route )

2. Define Routes
   ```WebAssembly
   import { Routes, Route, Link } from "react-router-dom";

   <BrowserRouter>
   	<Link to="/"> Home </Link>
   	<Link to="/login"> Login </Link>
   	<Routes>
   		<Route path="/" element={<Home/>}/>
   		<Route path="/login" element={<Login/>}/>
   	</Routes>
   </BrowserRouter>
   ```

- Link → clickable navigation that changes the URL without refreshing.
- Route → defines  the each path and which component to show.
- Routes → container that holds all possible routes.

##### Default path:

```WebAssembly
<Route path="*" element={<Home/>}/>
```

##### Route parameter:

1. A variable passed inside the URL for passing dynamic value

##### 1) set url with dynamic value (it changes the ulr)

```WebAssembly
let user={name:'syed',age:20,isAdmin:true}

<Link to={`/login/${user.name}`} > Login </Link>
```

##### 2) configure the route

```WebAssembly
<Route path="/login/:user" element={<Login/>} />
```

1. it expect the same url to laod component
2. :user :  it's a placeholder,that accept whatever the value comes after the "/login"

##### 3) Use the Value from the URL

  --> In Login.jsx

```WebAssembly
import {useParams} from './react-router-dom'

let {user}=useParams();
```

## Nested Routes

1. A Route defined inside the another Route
2. ```WebAssembly
   <Routes>
   		<Route path="/products" element={<Products/>}/>
   			<Route path="details" element={<Details/>}/>
   			<Route path="lists" element={<Lists/>}/>
   			<Route path="stock" element={<Stock/>}/>
   			<Route index element={<Lists/>}/>          // default load
   		<<Route/>
   </Routes>
   ```

   1) Nested path should not start with "/"

3) In Products.jsx

   ```WebAssembly
   import {Outlet} from './react-router-dom';

   <Link to="details">Details</Link>
   <Link to="lists">Lists</Link>
   <Outlet/>
   ```

   Outlet : Place to render the child component to parent component

## useNavigate

1. Programetically change the url
2. ```WebAssembly
   import {useNavigate} from './react-router-dom'

   const navigate=useNavigate();

   <button onClick={()=>{navigate("/home")}}>Home</button>
   ```
