import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import './App.css';

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id===product.id ? {...item, qty: item.qty+1} : item));
    } else {
      setCart([...cart, {...product, qty:1}]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart(cart.map(item => item.id===id ? {...item, qty} : item));
  };

  return (
    <div>
      <Navbar setPage={setPage} cartCount={cart.reduce((s,i)=>s+i.qty,0)} />
      {page==='home' && <Home setPage={setPage} />}
      {page==='products' && <Products addToCart={addToCart} />}
      {page==='cart' && <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />}
    </div>
  );
}

export default App;
