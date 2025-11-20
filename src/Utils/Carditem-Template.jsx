const CardItems = ({ name, img, price, desc, avgRating  }) => {
  return (
    <div className="food-item">
      <img className="kfc-item" alt="burger" src={img} />
      <br />
      <h3 className="food-detail">{name}</h3>
      <br />
      <p className="food-desc">{desc}</p>
      <p className="Avg-Rating "> {avgRating}</p>
      <p className="food-price">{price}</p>
      <br />
      <button className="buy-btn">Buy Now</button>
      <br />
    </div>
  );
};


export default CardItems;