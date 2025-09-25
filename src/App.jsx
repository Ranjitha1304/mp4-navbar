import React, { useState } from "react";
import Navbar from "./components/Navbar";

export default function App() {
  const [activeId, setActiveId] = useState(1); // default active: Home

  return (
    <div>
      <Navbar activeId={activeId} setActiveId={setActiveId} />

      <main style={{ padding: "2rem" }}>
        {activeId === 1 && (
          <div>
            <h1>Home Page</h1>
            <p>This is the home page content.</p>
          </div>
        )}
        {activeId === 2 && (
          <div>
            <h1>Products Page</h1>
            <p>Here we list all our products.</p>
          </div>
        )}
        {activeId === 3 && (
          <div>
            <h1>Offers Page</h1>
            <p>Check out our latest offers and discounts!</p>
          </div>
        )}
        {activeId === 4 && (
          <div>
            <h1>Contact Page</h1>
            <p>Get in touch with us here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
