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

## Passing Data Between Routes

Choose the way to pass data based on what the data represents:

| Method | Best for | Example |
| --- | --- | --- |
| Route params | Required identifiers that are part of the path | `/login/syed`, `/products/42` |
| Search params | Optional, shareable URL options such as filters or pages | `/product/list?category=books&page=2` |
| Navigation state | Temporary context for the next page that does not need to be in the URL | A message or item passed during navigation |

### Route params

The current app passes the username in the login URL:

```jsx
<Link to={`/login/${user.name}`}>Login</Link>
```

The route declares a named parameter, and `useParams` reads its value:

```jsx
<Route path="/login/:user" element={<Login />} />
```

```jsx
import { useParams } from "react-router-dom";

const { user } = useParams();
```

For `/login/syed`, `user` is `"syed"`. Route params are appropriate for
identifying a specific resource, such as a product ID.

### Search params

Search params are the query-string values after `?`. Use them for optional
values that should remain visible in, and be shareable through, the URL.

```jsx
import { Link, useSearchParams } from "react-router-dom";

// Link to a product list filtered to books, on page 2:
<Link to="/product/list?category=books&page=2">Books</Link>

// Inside ProductList:
const [searchParams, setSearchParams] = useSearchParams();
const category = searchParams.get("category");
const page = searchParams.get("page");

// Update a search param while keeping the others:
setSearchParams((currentParams) => {
  const nextParams = new URLSearchParams(currentParams);
  nextParams.set("page", "3");
  return nextParams;
});
```

The `ProductList` route can read these values even though it is nested under
`/product`. A URL with search params can be refreshed or shared and keeps the
same filter/page selection.

### Navigation state

Use navigation state for temporary context that should not appear in the URL:

```jsx
<Link
  to="/product/details"
  state={{ message: "Opened from the product list" }}
>
  View details
</Link>
```

Read that state in the destination component with `useLocation`:

```jsx
import { useLocation } from "react-router-dom";

const { state } = useLocation();
const message = state?.message;
```

Navigation state is useful for one-time UI context, but unlike path and search
params it is not represented in the URL. Do not rely on it for data that must
survive copying the URL or opening the page directly.

## Protected Routes

A protected route allows only authenticated users to open a page.
In this project, `/product` is protected. If a guest tries to open it,
React Router redirects the guest to `/login/guest`.

### 1. Keep the authentication state

The application stores whether the user is logged in with React state:

```JavaScript
const [isAuthenticated, setIsAuthenticated] = useState(false);

function login() {
  setIsAuthenticated(true);
}

function logout() {
  setIsAuthenticated(false);
}
```

`isAuthenticated` means "the user has proven their identity."
This is only a frontend demo; a real application must verify credentials
with a secure backend and server-managed session or token.

### 2. Redirect with Navigate

First, import `Navigate` from React Router:

```JavaScript
import { Navigate } from "react-router-dom";
```

Then use a conditional expression in the protected route:

```JavaScript
<Route
  path="/product"
  element={
    isAuthenticated ? (
      <Product />
    ) : (
      <Navigate to="/login/guest" replace />
    )
  }
>
  <Route path="details" element={<ProductDetail />} />
  <Route path="list" element={<ProductList />} />
  <Route index element={<ProductList />} />
</Route>
```

If `isAuthenticated` is `true`, React displays `<Product />`.
If it is `false`, `Navigate` redirects to the login page.

`Navigate` works because it is a React component. React Router changes
the browser URL when this component is rendered.

`replace` prevents the blocked URL from remaining in browser history.

### 3. Handle unknown routes with a custom 404 page

A route whose path is `*` acts as a fallback. React Router shows it when
the URL does not match any route declared above it:

```JavaScript
<Route path="*" element={<NotFound />} />
```

In this project, `NotFound.jsx` displays a custom 404 message and provides
a link back to the home page:

```JavaScript
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/">Go to Home</Link>
    </main>
  );
}
```

- `*` matches unknown URLs.
- The fallback route should normally be placed last.
- It does not automatically redirect to another route.
- `<Link>` lets the user choose a valid destination.

### 4. Why use `replace`

Normal navigation adds a new browser-history entry:

```JavaScript
navigate("/login");
```

Using `replace` replaces the current history entry instead:

```JavaScript
navigate("/login", { replace: true });
```

With `<Navigate>`, write the same behavior as:

```JavaScript
<Navigate to="/login" replace />
```

Use `replace` for redirects such as:

- Sending an unauthorized user to login.
- Redirecting an unknown URL to a default route.
- Sending a user away after a login or logout action.
- Redirecting old URLs to new URLs.

Without `replace`, the Back button could return to a protected or invalid
page. With `replace`, that unnecessary history entry is not created.

### 5. Return to the requested page after login

The login page calls `onLogin()` to change the authentication state and
then navigates back to the home page:

```JavaScript
function handleLogin() {
  onLogin();
  navigate("/", { replace: true });
}
```

After login, the user can open `/product` again because
`isAuthenticated` is now `true`.

### Important security rule

Protected routes improve navigation in the user interface, but they do not
secure a backend API by themselves. Frontend routes can always be modified
by the browser. Every real backend endpoint must independently verify
authentication and authorization.
