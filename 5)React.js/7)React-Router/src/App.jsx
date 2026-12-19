import { useState } from "react";
import {
  Link,
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import Home from "./Home.jsx";
import Login from "./Login";
import Product from "./Product";
import ProductDetail from "./ProductDetail";
import ProductList from "./ProductList";
import SignUp from "./SignUp";
import NotFound from "./NotFound";

export default function App() { 
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  let user = { name: "k.syed", city: "solamadevi" };

  function login() {
    setIsAuthenticated(true);
  }

  function logout() {
    setIsAuthenticated(false);
  }

  return (
    <div>
      <Router>
        <ol className="bg-gray-400 flex justify-around py-3 shadow-xl text-2xl fixed w-full">
          <li> <Link to="/">Home</Link> </li>
          {/*  route parameter */}
          <li> <Link to={`/login/${user.name}`}>Login</Link>{" "}</li>{" "}
          {/*  passed inside the url */}
          <li> <Link to="/signup">Sign Up</Link> </li>
          <li> <Link to="/product">Product</Link> </li>
          {isAuthenticated && (
            <li>
              <button type="button" onClick={logout}>
                Logout
              </button>
            </li>
          )}
        </ol>
        <div className="bg-gray-300 min-h-screen flex flex-col items-center justify-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/login/:user"
              element={
                <Login
                  isAuthenticated={isAuthenticated}
                  onLogin={login}
                />
              }
            />
            <Route path="/signup" element={<SignUp />} />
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
              <Route index path="list" element={<ProductList />} />
              <Route index element={<ProductList />} />
            </Route>
            {/* Render a 404 page for any URL that does not match above. */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}
