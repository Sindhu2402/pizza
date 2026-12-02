
import React, { useState } from "react";
import "./App.css";

const pizzas = [
  {
    name: "Pepperoni Pizza",
    subtitle: "A classic made extraordinary.",
    description: "Loaded with delicious pepperoni, rich mozzarella cheese and our signature tomato sauce.",
    price: "₹399",
    image: `${import.meta.env.BASE_URL}pizza1.png`,
    toppingImage: `${import.meta.env.BASE_URL}pepperoni.png`,
    bg: "#40151c",
    nav: "#280b11",
    accent: "#f4a261",
  },
  {
    name: "Mushroom Pizza",
    subtitle: "Freshness in every bite.",
    description: "A delicious combination of fresh mushrooms, creamy cheese and aromatic herbs.",
    price: "₹349",
    image: `${import.meta.env.BASE_URL}pizza2.png`,
    toppingImage: `${import.meta.env.BASE_URL}mushroom.png`,
    bg: "#31513a",
    nav: "#1b3828",
    accent: "#d8e6ad",
  },
  {
    name: "Mexican Veg Pizza",
    subtitle: "A little spice. A lot of flavour.",
    description: "A colourful mix of vegetables, jalapenos, cheese and Mexican spices.",
    price: "₹379",
    image: `${import.meta.env.BASE_URL}pizza3.png`,
    toppingImage: `${import.meta.env.BASE_URL}mexican.png`,
    bg: "#70452b",
    nav: "#432718",
    accent: "#ffe1a6",
  },
  {
    name: "Chicken Pizza",
    subtitle: "Made for chicken lovers.",
    description: "Juicy chicken toppings, melted cheese and a flavourful special sauce.",
    price: "₹449",
    image: `${import.meta.env.BASE_URL}pizza4.png`,
    toppingImage: `${import.meta.env.BASE_URL}chicken.png`,
    bg: "#76351e",
    nav: "#492013",
    accent: "#ffd09a",
  },
  {
    name: "Paneer Pizza",
    subtitle: "The perfect desi twist.",
    description: "Soft paneer cubes, fresh vegetables and creamy mozzarella on a crispy base.",
    price: "₹369",
    image: `${import.meta.env.BASE_URL}pizza5.png`,
    toppingImage: `${import.meta.env.BASE_URL}panner.png`,
    bg: "#a65b16",
    nav: "#70370f",
    accent: "#ffe0a3",
  },
  {
    name: "Cheese Pizza",
    subtitle: "Extra cheese. Extra happiness.",
    description: "A rich and creamy cheese-loaded pizza for every cheese lover.",
    price: "₹329",
    image: `${import.meta.env.BASE_URL}pizza6.png`,
    toppingImage: `${import.meta.env.BASE_URL}chees.png`,
    bg: "#a76b32",
    nav: "#70421f",
    accent: "#ffe0a3",
  },
];

function App() {
  const [active, setActive] = useState(0);
  const [spinKey, setSpinKey] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const pizza = pizzas[active];

  const changePizza = (direction) => {
    setActive((current) => (current + direction + pizzas.length) % pizzas.length);
    setSpinKey((key) => key + 1);
    setHasInteracted(true);
  };

  const selectPizza = (index) => {
    setActive(index);
    setSpinKey((key) => key + 1);
    setHasInteracted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const rotatePizza = () => {
    setSpinKey((key) => key + 1);
    setHasInteracted(true);
  };

  const addToCart = () => {
    setCart((count) => count + 1);
  };

  return (
    <div
      className="website"
      style={{
        "--theme-bg": pizza.bg,
        "--theme-nav": pizza.nav,
        "--theme-accent": pizza.accent,
      }}
    >
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          PIZZ<span>ORA</span><i>.</i>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Our Menu</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="nav-right">
          <button className="cart-button" onClick={addToCart}>
            Cart <span className="cart-count">{cart}</span>
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        {/* LEFT TOPPINGS */}
        <div className="corner-toppings left-corner">
          {[1, 2, 3].map((item) => (
            <img
              key={item}
              src={pizza.toppingImage}
              alt="Pizza topping"
              className={`floating-topping topping-${item}`}
            />
          ))}
        </div>

        {/* RIGHT TOPPINGS */}
        <div className="corner-toppings right-corner">
          {[1, 2, 3].map((item) => (
            <img
              key={item}
              src={pizza.toppingImage}
              alt="Pizza topping"
              className={`floating-topping topping-${item}`}
            />
          ))}
        </div>

        <div className="hero-content">
          <p className="eyebrow">
            <span></span> FRESHLY BAKED WITH LOVE
          </p>

          <h1>
            Taste the
            <br />
            <span>Happiness.</span>
          </h1>

          <p className="hero-subtitle">{pizza.subtitle}</p>
          <p className="hero-description">{pizza.description}</p>

          <div className="hero-price">
            <span>Starting from</span>
            <strong>{pizza.price}</strong>
          </div>

          <div className="hero-buttons">
            <button className="order-button" onClick={addToCart}>
              Order Now <span>↗</span>
            </button>

            <a href="#menu" className="explore-button">
              Explore Menu <span>→</span>
            </a>
          </div>

          <div className="hero-bottom-info">
            <div>
              <strong>100%</strong>
              <span>Fresh ingredients</span>
            </div>
            <div>
              <strong>30 min</strong>
              <span>Fast delivery</span>
            </div>
          </div>
        </div>

        {/* CENTRE PIZZA */}
        <div className="pizza-stage">
          <div className="pizza-circle">
            <div className="pizza-orbit orbit-one"></div>
            <div className="pizza-orbit orbit-two"></div>

            <img
              key={`${active}-${spinKey}`}
              src={pizza.image}
              alt={pizza.name}
              className={`main-pizza ${hasInteracted ? "pizza-changing" : ""}`}
              onClick={rotatePizza}
              title="Click to rotate"
            />
          </div>

          <div className="pizza-label">
            OUR SIGNATURE PIZZA
          </div>

          <div className="pizza-name-tag">
            <span>NOW SERVING</span>
            <strong>{pizza.name}</strong>
          </div>
        </div>

        {/* SLIDER CONTROLS */}
        <div className="slider-controls">
          <button onClick={() => changePizza(-1)} aria-label="Previous pizza">
            ←
          </button>

          <div className="slider-number">
            <strong>0{active + 1}</strong>
            <span>/ 0{pizzas.length}</span>
          </div>

          <button onClick={() => changePizza(1)} aria-label="Next pizza">
            →
          </button>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="marquee">
        <div className="marquee-track">
          <span>FRESHLY BAKED</span> ✦
          <span>MADE WITH LOVE</span> ✦
          <span>EXTRA CHEESY</span> ✦
          <span>FRESHLY BAKED</span> ✦
          <span>MADE WITH LOVE</span> ✦
          <span>EXTRA CHEESY</span> ✦
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <p className="section-kicker">THE GOOD STUFF</p>
          <h2>Explore Our <span>Menu.</span></h2>
          <p>Find your favourite slice of happiness.</p>
        </div>

        <div className="menu-grid">
          {pizzas.map((item, index) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-image-wrap">
                <img src={item.image} alt={item.name} />
                <span className="menu-index">0{index + 1}</span>
              </div>

              <div className="menu-card-info">
                <div>
                  <h3>{item.name}</h3>
                  <strong>{item.price}</strong>
                </div>

                <button
                  onClick={() => selectPizza(index)}
                  aria-label={`View ${item.name}`}
                >
                  ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src={`${import.meta.env.BASE_URL}pizza1.png`}
            alt="Freshly baked pizza"
          />

          <div className="about-stamp">
            <span>MADE</span>
            <strong>FRESH</strong>
            <span>EVERY DAY</span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-kicker">A LITTLE ABOUT US</p>

          <h2>
            Not just pizza.
            <br />
            It's <span>happiness.</span>
          </h2>

          <p>
            At PIZZORA, every pizza begins with fresh ingredients,
            delicious flavours and a passion for great food.
            From classic favourites to exciting new combinations,
            we make every bite special.
          </p>

          <a href="#menu" className="about-link">
            Discover our menu <span>↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-top">
          <div>
            <a href="#home" className="logo footer-logo">
              PIZZ<span>ORA</span><i>.</i>
            </a>
            <p>Good pizza. Great moments. Always fresh.</p>
          </div>

          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PIZZORA. All rights reserved.</span>
          <span>MADE WITH ♥ FOR PIZZA LOVERS</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
