import React from 'react'
import Navbar from '../Component/Navbar'
import "../styling/main.css"
function AboutUs() {
  return (
    <div>
        <Navbar/>
      <div className="container">
          <section className="bg-danger text-light text-center py-5 mt-5">
        <div className="container">
          <h1 className="fw-bold display-5">About Us</h1>
          <p className="lead mt-3">
            Serving flavor, passion, and joy — one bite at a time!
          </p>
        </div>
      </section>

      {/* About Story Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800"
                alt="Restaurant"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold text-danger mb-3">Our Story</h2>
              <p className="text-secondary">
                Welcome to <strong>Foodie's Heaven</strong> — where every dish tells
                a story! Since our opening, we’ve been committed to providing
                delicious meals made from the freshest ingredients, blending
                traditional recipes with modern flavors.
              </p>
              <p className="text-secondary">
                Our chefs pour their hearts into every dish, ensuring a dining
                experience that’s both flavorful and unforgettable.
              </p>
              <button className="btn btn-danger mt-3">Explore Menu</button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values / Features Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold text-danger mb-4">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
                  alt="Fresh Ingredients"
                  width="70"
                  className="mx-auto mb-3"
                />
                <h5 className="fw-semibold">Fresh Ingredients</h5>
                <p className="text-secondary small">
                  We use only the freshest and highest quality ingredients to
                  prepare every dish on our menu.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
                  alt="Best Chefs"
                  width="70"
                  className="mx-auto mb-3"
                />
                <h5 className="fw-semibold">Expert Chefs</h5>
                <p className="text-secondary small">
                  Our passionate chefs craft each meal with perfection, love, and
                  attention to detail.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4 h-100">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3082/3082031.png"
                  alt="Fast Delivery"
                  width="70"
                  className="mx-auto mb-3"
                />
                <h5 className="fw-semibold">Fast Service</h5>
                <p className="text-secondary small">
                  Enjoy quick, hassle-free service and timely delivery right at your
                  doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}

export default AboutUs
