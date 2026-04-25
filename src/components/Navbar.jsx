import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  const [menu, setMenu] = useState(null);
  const navigate = useNavigate();

  const cities = [
    "Bangalore","Hyderabad","Chennai","Mumbai","Delhi","Ahmedabad","Pune","Kolkata"
  ];

  const truckTypes = [
    "Chota Hathi","Tata Ace","Tata 407","Tempo","Container Truck","Eicher Truck"
  ];

  return (
    <div className="nav-main">

      <div className="logo" onClick={()=>navigate("/")}>
        🚛 Vasav Cargo Movers
      </div>

      <ul className="menu">

        <li onMouseEnter={()=>setMenu("hire")} onMouseLeave={()=>setMenu(null)}>
          HIRE TRUCK
          {menu==="hire" && (
            <div className="mega">
              {cities.map(c=>(
                <div onClick={()=>navigate(`/contact?city=${c}`)} key={c}>{c}</div>
              ))}
            </div>
          )}
        </li>

        <li onMouseEnter={()=>setMenu("transport")} onMouseLeave={()=>setMenu(null)}>
          TRANSPORT SERVICES
          {menu==="transport" && (
            <div className="mega">
              {cities.map(c=>(
                <div key={c}>{c}</div>
              ))}
            </div>
          )}
        </li>

        <li onMouseEnter={()=>setMenu("truck")} onMouseLeave={()=>setMenu(null)}>
          TRUCK TYPE
          {menu==="truck" && (
            <div className="mega">
              {truckTypes.map(t=>(
                <div key={t}>{t}</div>
              ))}
            </div>
          )}
        </li>

        <li onClick={()=>navigate("/about")}>ABOUT US</li>
        <li onClick={()=>navigate("/contact")}>CONTACT</li>

      </ul>

      <div className="phone">📞 70023 97123</div>
    </div>
  );
}