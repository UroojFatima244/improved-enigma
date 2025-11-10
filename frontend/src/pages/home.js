import React from "react";
import "./Home.css";
import image from '../assets/images.jpg';


function Home() {
  const products = [
    {
      id: 1,
      name: "Royal Prince Kurta",
      img: "https://i.ibb.co/8KgF4xG/kid1.jpg",
      price: "Rs. 2,499",
    },
    {
      id: 2,
      name: "Little Queen Frock",
      img: "https://i.ibb.co/D7DnPHF/kid2.jpg",
      price: "Rs. 2,199",
    },
    {
      id: 3,
      name: "Classic Baby Sherwani",
      img: "https://i.ibb.co/ncr5xqz/kid3.jpg",
      price: "Rs. 3,299",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">👑 Nawab Outfits</h1>
          <p className="hero-subtitle">
            Where style meets comfort for your little princes & princesses!
          </p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </section>

      {/* Product Section */}
      <section className="products-section">
        <h2 className="section-title">✨ Nawab Outfits ✨</h2>
        <div className="cards-container">
          {products.map((item) => (
            <div key={item.id} className="card">
              <div className="card-inner">
                <div className="card-front">
                  <img src={image} alt={item.name} />
                </div>
                <div className="card-back">

                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                  <button className="buy-btn">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Nawab Outfits | Designed with ❤️ for kids</p>
      </footer>
    </div>
  );
}

export default Home;

