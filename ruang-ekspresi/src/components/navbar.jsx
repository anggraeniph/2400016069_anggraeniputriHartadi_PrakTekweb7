import React from "react";
import RuangLogo from "../assets/ruanglogo.svg";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-wrapper">

        {/* Logo Section */}
        <div className="nav-left">
          <img src={RuangLogo} alt="logo" className="nav-logo" />

          <div className="nav-title-group">
            <span className="nav-title-1">ruang</span>
            <span className="nav-title-2">ekspresi</span>
          </div>
        </div>

        {/* Menu Section */}
        <ul className="nav-menu">
          <li>Home</li>
          <li>About</li>
          <li>Program</li>
          <li>Project</li>
          <li>Testimonials</li>
          <li>Contact</li>
        </ul>

      </div>
    </nav>
  );
}
