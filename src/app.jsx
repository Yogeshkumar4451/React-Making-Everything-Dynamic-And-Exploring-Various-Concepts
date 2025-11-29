import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Component/header";
import Footer from "./Component/Footer";
import Body from "./Component/Body";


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
