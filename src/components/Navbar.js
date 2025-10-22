import React from "react";

function Navbar({ setPage, cartCount }) {
  return (
    <div className="navbar">
      <h1 onClick={() => setPage("home")}>🌿 Paradise Nursery</h1>
      <div>
        <button onClick={() => setPage("products")}>Produk</button>
        <button onClick={() => setPage("cart")}>🛒 Keranjang ({cartCount})</button>
      </div>
    </div>
  );
}

export default Navbar;
