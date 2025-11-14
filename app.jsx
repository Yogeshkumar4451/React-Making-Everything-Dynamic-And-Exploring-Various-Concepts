import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return (
    <div className="Logo-container">
      <img
        src="https://graphicdesigneye.com/images/rastaurant-logo-design-service.png"
        alt="Logo-Image"
      />

      <div className="Search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Search Your favorite Dish..."
        />

        <button className="search-btn">Search</button>
      </div>

      <div className="Nav-container">
        <ul className="UL-lists">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Cards</li>
        </ul>
      </div>
    </div>
  );
};


/* This Below Code Is For The One Component , Hard Coded Code */


// const ResturantCard = () => {
//   return (
//     <div className="food-items">
//       <img
//         className="samosa-item"
//         alt="Samosa- Image"
//         src="https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470"
//       />
//       <br />
//       <h3 className="food-detail">Indian Special Samosa</h3>
//       <br />
//       <p className="food-desc">
//         Crispy on the outside, spicy potato filling on the inside.
//       </p>
//       <br />
//       <button className="buy-btn">Buy Now</button>
//     </div>
//   );
// };


// This Is The Dynamic Yet For Multiple Components, Which We Can Reuse As Much As We Want Just We Have To Change The id,name,desc,price,img And Boom! 


const CardItems = ({ name, img, price, desc }) => {
  return (
    <div className="food-item">
      <img className="kfc-item" alt="burger" src={img} />
      <br />
      <h3 className="food-detail">{name}</h3>
      <br />
      <p className="food-desc">{desc}</p>
      <p className="food-price">{price}</p>
      <br />
      <button className="buy-btn">Buy Now</button>
      <br />
    </div>
  );
};

const BodyData = [
  {
    id: 1,
    name: "Burger King",
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
    desc: "Crispy, juicy & overloaded with flavor. Pure satisfaction.",
    price: "₹49 Only",
  },
  {
    id: 2,
    name: "KFC Chicken Box",
    img: "https://images.unsplash.com/photo-1606756790138-3160e59d7c7b?auto=format&fit=crop&w=800&q=80",
    desc: "Crunchy fried chicken with classic golden fries.",
    price: "₹399 Only",
  },
  {
    id: 3,
    name: "Indian Samosa",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    desc: "Crispy outside, spicy potato magic inside.",
    price: "₹69 Only",
  },
];

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-section">
        <img
          src="https://graphicdesigneye.com/images/rastaurant-logo-design-service.png"
          alt="Logo"
          className="footer-logo"
        />
        <p className="footer-desc">
          Serving fresh, crispy, and delicious food since 2025. <br />
          Your taste, our responsibility.
        </p>
      </div>

      {/* Quick Links */}
      <div className="footer-section">
        <h3 className="footer-title">Quick Links</h3>
        <ul className="footer-list">
          <li>Home</li>
          <li>About Us</li>
          <li>Menu</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </div>

      
      <div className="footer-section">
        <h3 className="footer-title">Customer Support</h3>
        <ul className="footer-list">
          <li>Help & FAQ</li>
          <li>Refund Policy</li>
          <li>Terms & Conditions</li>
          <li>Support</li>
        </ul>
      </div>

      
      <div className="footer-section">
        <h3 className="footer-title">Contact Us</h3>
        <p>📍 Ludhina, Punjab</p>
        <p>📞 +91 9884391999</p>
        <p>✉️ YogeshKumar234ldh@gmail.com</p>

        {/* Social Icons */}
        <div className="footer-socials">
          <span>📸</span>
          <span>👍</span>
          <span>▶️</span>
          <span>🐦</span>
        </div>
      </div>

      
      <div className="footer-bottom">
        © 2025 Foodie Place. All rights reserved.
      </div>

    </footer>
  );
};

const Body = () => {
  return (
    <div className="body-container">
      <div className="resturant-container">
        {BodyData.map((food) => (
          <CardItems
            key={food.id}
            name={food.name}
            img={food.img}
            desc={food.desc}
            price={food.price}
          />
        ))}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
      
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
