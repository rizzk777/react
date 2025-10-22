import React from "react";
import CartItem from "../components/CartItem";

function Cart({ cart, removeFromCart, updateQty }) {
  const totalItems = cart.reduce((s,i)=>s+i.qty,0);
  const totalPrice = cart.reduce((s,i)=>s + i.qty * i.price, 0);
  return (
    <div className="cart">
      <h2>Keranjang Belanja</h2>
      <p>Total item: <strong>{totalItems}</strong></p>
      {cart.length === 0 && <p>Keranjang kosong.</p>}
      {cart.map(item=>(
        <CartItem key={item.id} item={item} removeFromCart={removeFromCart} updateQty={updateQty} />
      ))}
      {cart.length>0 && (
        <div className="cart-total">
          Total Harga: Rp {totalPrice.toLocaleString('id-ID')}
          <div className="actions">
            <button onClick={()=>alert('Lanjutkan Belanja')}>Lanjutkan Belanja</button>
            <button onClick={()=>alert('Checkout: Segera Hadir')}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
