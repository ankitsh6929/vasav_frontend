import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./navbar.css";

import logo from "../assets/logo.png";

export default function Navbar() {
  const [menu, setMenu] = useState(null);
  const navigate = useNavigate();

  const cities = [
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Mumbai",
    "Delhi",
    "Ahmedabad",
    "Pune",
    "Kolkata",
  ];

  const truckTypes = [
    "Chota Hathi",
    "Tata Ace",
    "Tata 407",
    "Tempo",
    "Container Truck",
    "Eicher Truck",
  ];

  const goToContact = (city) => {
    navigate(`/contact?city=${city}`);
    setMenu(null);
  };

  return (
    <div className="nav-main">

      {/* LEFT MENU */}
      <ul className="menu left-menu">

        <li onClick={() => navigate("/")}>
          HOME
        </li>

        {/* HIRE TRUCK */}
        <li
          className="dropdown"
          onMouseEnter={() => setMenu("hire")}
          onMouseLeave={() => setMenu(null)}
        >
          HIRE TRUCK

          {menu === "hire" && (
            <div className="mega">
              {cities.map((c) => (
                <div
                  key={c}
                  className="mega-item"
                  onClick={() => goToContact(c)}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </li>

        {/* TRANSPORT SERVICES */}
        <li
          className="dropdown"
          onMouseEnter={() => setMenu("transport")}
          onMouseLeave={() => setMenu(null)}
        >
          TRANSPORT SERVICES

          {menu === "transport" && (
            <div className="mega">
              {cities.map((c) => (
                <div
                  key={c}
                  className="mega-item"
                  onClick={() => goToContact(c)}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </li>

      </ul>

      {/* CENTER LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="VCM Logo" className="logo-img" />

        <div className="logo-text">
          Vasav Cargo Movers
        </div>
      </div>

      {/* RIGHT MENU */}
      <ul className="menu right-menu">

        {/* TRUCK TYPES */}
        <li
          className="dropdown"
          onMouseEnter={() => setMenu("truck")}
          onMouseLeave={() => setMenu(null)}
        >
          TRUCK TYPE

          {menu === "truck" && (
            <div className="mega">
              {truckTypes.map((t) => (
                <div
                  key={t}
                  className="mega-item"
                  onClick={() => navigate("/contact")}
                >
                  {t}
                </div>
              ))}
            </div>
          )}
        </li>

        <li onClick={() => navigate("/about")}>
          ABOUT US
        </li>

        <li onClick={() => navigate("/contact")}>
          CONTACT
        </li>

      </ul>

      {/* PHONE */}
      <div className="phone">
        📞 70023 97123
      </div>

    </div>
  );
}