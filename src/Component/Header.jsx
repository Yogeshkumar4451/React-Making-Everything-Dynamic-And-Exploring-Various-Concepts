import Body from "./Body";
import { LOGO_URL } from "../Assets/images/Logo";
import { useState } from "react";

const Header = () => {
  const [BtnName, setBtnName] = useState("Login");

  return (
    <div className="Logo-container">
      <img type="module" src={LOGO_URL} alt="Logo-Image" />

     

      <div className="Nav-container">
        <ul className="UL-lists">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Cards</li>
          <button
            className="login-btn"
            onClick={() => {
              if (BtnName === "Login") {
                setBtnName("Logout");
              } else {
                setBtnName("Login");
              }
            }}
          >
            {" "}
            {BtnName}{" "}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
