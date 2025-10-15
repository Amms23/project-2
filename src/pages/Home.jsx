import React from "react";
import Navbar from "../Component/Navbar";
import "../styling/main.css"
import Slider from "../Component/Slider";
import { useNavigate } from "react-router-dom";

function Home() {
  // Example function for your button
  const navigate = useNavigate()
  const CallByid = () => {
    navigate("/about-us")
  };

  return (
    <div>
      <Navbar />
      <Slider/>
      <div className="container">
        <div className="container">
          <div id="btc" className="font text-center mt-3 mb-5 fw-bold text-danger">
            <button className="btn btn-primary m-2" onClick={CallByid}>
              Get Deals
            </button>
          </div>

          <div id="products" className="d-flex flex-wrap">
            <h2 className="mt-4">Products</h2>
          </div>

          {/* Burgers */}
          <h1 className="font text-center mt-3 mb-5 fw-bold text-danger">
            BURGERS
          </h1>
          <div className="row g-4 justify-content-center burger-container">
            {/* JS will insert burger cards here */}
          </div>

          {/* Starters */}
          <h1 className="font text-center mt-3 mb-5 fw-bold text-danger">
            STARTERS
          </h1>
          <div className="row g-4 justify-content-center starters-container">
            {/* JS will insert starter cards here */}
          </div>

          {/* BBQ */}
          <h1 className="font text-center mt-3 mb-5 fw-bold text-danger">
            BBQ
          </h1>
          <div className="row g-4 justify-content-center bbq-container">
            {/* JS will insert BBQ cards here */}
          </div>

          {/* Drinks */}
          <h1 className="font text-center mt-3 mb-5 fw-bold text-danger">
            DRINKS
          </h1>
          <div className="row g-4 justify-content-center drink-container">
            {/* JS will insert drink cards here */}
          </div>

          {/* Desi Food */}
          <h1 className="font text-center mt-3 mb-5 fw-bold text-danger">
            DESI FOOD
          </h1>
          <div className="row g-4 justify-content-center desifood-container">
            {/* JS will insert Desi food cards here */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
