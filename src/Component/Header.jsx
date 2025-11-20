import { LOGO_URL } from "../Assets/images/Logo";

const Header = () => {
  return (
    <div className="Logo-container">
      <img
      type= "module"
        src={LOGO_URL}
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

export default Header;