import React from "react";
import "./Navbar.css";

const links = [
  { id: 1, label: "Home" },
  { id: 2, label: "Products" },
  { id: 3, label: "Offers" },
  { id: 4, label: "Contact" },
];

export default function Navbar({ activeId, setActiveId }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">MyBrand</div>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-btn ${activeId === link.id ? "active" : ""}`}
                onClick={() => setActiveId(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* <div className="right">🔍</div> */}
      </div>
    </nav>
  );
}
