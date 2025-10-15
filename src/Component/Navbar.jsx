import React from "react";
import logo from "../assets/lgo.png"
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  // Example function for your button
  const navigate = useNavigate()
  const Navigator = () => {
    navigate("/login-form")
  };
  return (
    <div>

    <nav className="navbar navbar-expand-lg bg-danger text-light p-2">
      <div className="container-fluid">
        {/* Logo */}
        <Link to={"/"} className="navbar-brand text-light fw-bold" style={{ fontSize: "2rem" }}>
          <img src={logo} alt="Logo" width="50" className="me-2" />
          Foodies
        </Link>

        {/* Toggler Button */}
        <button
          className="navbar-toggler text-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-3">
            <li className="nav-item">
              <Link to={'/'} className="nav-link text-light">
                HOME
              </Link>
            </li>
            <li className="nav-item">
              <Link to={"/special-deals"} className="nav-link text-light">
                SPECIAL DISHES
              </Link>
            </li>
            <li className="nav-item">
              <Link to={"/"} className="nav-link text-light">
                DEALS
              </Link>
            </li>
            <li className="nav-item">
              <Link to={'/about-us'} className="nav-link text-light">
                ABOUT US
              </Link>
            </li>
            <li className="nav-item">
              <Link to={"/contact-us"} className="nav-link text-light">
                CONTACT US
              </Link>
            </li>
            <li className="nav-item">
             <button className="btn btn-primary" onClick={Navigator}>Login</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
          </div>
  );
}

export default Navbar;
