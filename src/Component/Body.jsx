import CardItems from "../Utils/Carditem-Template";
import BodyData from "../Utils/ConfigDrivenUI";
import { useState } from "react";


 
const Body = () => {

const [DummyData, setDummyData] = useState(BodyData)
  return (
    <div className="body-container">
      <div className="left-filter">
    <button
  className="Filter-btn"
  onClick={() => {
    const Filtered = DummyData.filter((res) =>Number(res.avgRating > 4));
    setDummyData(Filtered);
  }}
>
  Top Rated Food Items 
</button>
      </div>
      <div className="resturant-container">
        {DummyData.map((food) => (
          <CardItems
            key={food.id} {...food}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;
