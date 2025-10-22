import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Peace Lily", price: 180000, img: "/images/peace-lily.svg", desc: "Membersihkan udara dan mudah dirawat." , category: "Daun Besar"},
  { id: 2, name: "Snake Plant", price: 90000, img: "/images/snake-plant.svg", desc: "Tahan kering, bagus untuk pemula.", category: "Tahan Kering"},
  { id: 3, name: "Spider Plant", price: 75000, img: "/images/spider-plant.svg", desc: "Menjernihkan udara dari zat berbahaya.", category: "Gantung"},
  { id: 4, name: "Rubber Plant", price: 140000, img: "/images/rubber-plant.svg", desc: "Daun tebal mengkilap, dekoratif.", category: "Daun Besar"},
  { id: 5, name: "Aloe Vera", price: 60000, img: "/images/aloe-vera.svg", desc: "Multi guna untuk kesehatan.", category: "Sukulen"},
  { id: 6, name: "Rosemary", price: 85000, img: "/images/rosemary.svg", desc: "Herbal aromatik untuk dapur.", category: "Herbal"},
];

function Products({ addToCart }) {
  // group categories
  const cats = [...new Set(products.map(p=>p.category))];
  return (
    <div className="product-list">
      {cats.map(cat => (
        <section key={cat} style={{marginBottom:28}}>
          <h3 style={{color:'#2f8f46'}}>{cat}</h3>
          <div className="products-grid">
            {products.filter(p=>p.category===cat).map(p=>(
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Products;
