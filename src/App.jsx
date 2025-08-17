import React, { useState } from 'react';
import './App.css';
import Placement from './componenets/Placement/Placement';
import Products from './componenets/Products/Products';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const newCart = [...cart, product];
    setCart(newCart);
  };

  // Delete handler
  const deleteItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
  };

  return (
    <div className='flex gap-x-6'>
      <Products addToCart={addToCart} />
      <Placement cart={cart} deleteItem={deleteItem} />
    </div>
  );
}

export default App;

