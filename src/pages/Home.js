import React from "react";

function Home({ setPage }) {
  return (
    <div className="home">
      <div className="home-content">
        <h2>Paradise Nursery</h2>
        <p>Paradise Nursery — tempat terbaik untuk menemukan koleksi tanaman hias yang sehat dan indah untuk rumah Anda.</p>
        <button onClick={() => setPage('products')}>Mulai Belanja</button>
      </div>
    </div>
  );
}

export default Home;
