import React from 'react';
import '../assets/style/home.css';
import pizzaImg from '../assets/imagenes/FONDO1.jpg';


const Home = () => {
  return (
    <section className="home-container">
      <div className="promo-text">
        <h1>PEDÍ TU PIZZA AHORA</h1>
        <p>y disfrutala con quien quieras</p>
      </div>
      <div className="promo-image">
        <img src={pizzaImg} alt="Pizza deliciosa" />
      </div>
    </section>
  );
};

export default Home;
