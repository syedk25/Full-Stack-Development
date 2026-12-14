import React from 'react'
import ProductItem from './ProductItem'
import UserProfile from './UserProfile';

function Shop() {
  const [products, setProducts] = React.useState(
    { id: 1, name: "2222", price: 100000, description: '8GB/256GB' });

  const [user, setUser] = React.useState(
    { id: 1, name: "John Doe", age: 30, isAdmin: true });

  return (
    <div>
      <h1>Pro Drilling</h1>
      <p>passing props to many levels</p>
      <hr />
      <h1>Welcome to My Shop!</h1> 
      <ProductItem products={products} />
      <UserProfile user={user} />
    </div>
  );
}

export default Shop

