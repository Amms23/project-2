import React from "react";
import "../styling/slider.css";

function Slider() {
  return (
    <div>
      <div
        id="foodSlider"
        className="carousel slide mt-5 mb-5 position-relative"
        data-bs-ride="carousel"
      >
        {/* ✅ Indicators */}
        <div className="carousel-indicators position-absolute start-0 bottom-0 ms-3 mb-3">
          <button
            type="button"
            data-bs-target="#foodSlider"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#foodSlider"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
        </div>

        {/* ✅ Slides */}
        <div className="carousel-inner">
          {/* 1️⃣ Slide 1 */}
          <div className="carousel-item active">
            <div className="row text-center">
              <div className="col-6 col-md-3">
                <img
                  src="images/burger.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Burger"
                />
                <h5 className="mt-2 text-danger">Burgers</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/starter.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Starters"
                />
                <h5 className="mt-2 text-danger">Starters</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/bbq.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="BBQ"
                />
                <h5 className="mt-2 text-danger">BBQ</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/drink.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Drinks"
                />
                <h5 className="mt-2 text-danger">Drinks</h5>
              </div>
            </div>
          </div>

          {/* 2️⃣ Slide 2 */}
          <div className="carousel-item">
            <div className="row text-center">
              <div className="col-6 col-md-3">
                <img
                  src="images/desifood.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Desi Food"
                />
                <h5 className="mt-2 text-danger">Desi Food</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/chinese.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Chinese"
                />
                <h5 className="mt-2 text-danger">Chinese</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/korean.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Korean"
                />
                <h5 className="mt-2 text-danger">Korean</h5>
              </div>
              <div className="col-6 col-md-3">
                <img
                  src="images/pizza.jpg"
                  className="d-block w-100 rounded shadow"
                  alt="Pizza"
                />
                <h5 className="mt-2 text-danger">Pizza</h5>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#foodSlider"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#foodSlider"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  );
}

export default Slider;
