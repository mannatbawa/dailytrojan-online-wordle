import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="https://dailytrojan.com/">
          <img src={"/assets/dt-logo.svg"} alt="DT Logo" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
