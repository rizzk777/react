import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <span className="sale-badge">SALE</span>
      <img src={product.img} alt={product.name} />
      <h3 style={{marginTop:12}}>{product.name}</h3>
      <p style={{color:'#2f8f46', fontWeight:700}}>Rp {product.price.toLocaleString('id-ID')}</p>
      <p style={{flex:1,fontSize:14,color:'#666'}}>{product.desc}</p>
      <button style={{marginTop:10, padding:'10px 12px', background:'#2f8f46', color:'white', border:'none', borderRadius:8, cursor:'pointer'}} onClick={() => addToCart(product)}>
        Tambahkan ke Keranjang
      </button>
    </div>
  );
}

export default ProductCard;
