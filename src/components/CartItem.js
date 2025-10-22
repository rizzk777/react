import React from "react";

function CartItem({ item, removeFromCart, updateQty }) {
  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} />
      <div style={{flex:1}}>
        <h4 style={{margin:0}}>{item.name}</h4>
        <p style={{margin:'6px 0', color:'#2f8f46', fontWeight:700}}>Rp {item.price.toLocaleString('id-ID')}</p>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <button onClick={() => updateQty(item.id, Math.max(1, item.qty-1))} disabled={item.qty<=1}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => updateQty(item.id, item.qty+1)}>+</button>
        </div>
        <button style={{marginTop:8, background:'#ff6666', color:'white', border:'none', padding:'6px 10px', borderRadius:6}} onClick={() => removeFromCart(item.id)}>Hapus</button>
      </div>
    </div>
  );
}

export default CartItem;
