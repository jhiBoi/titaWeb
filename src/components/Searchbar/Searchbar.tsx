import React from "react";
import "./Searchbar.css";

const Searchbar: React.FC = () => {
  return (
    <div className="searchbar-container">
  <div className="search-left">
    <input type="text" className="search-input" placeholder="Search..." />
    <button className="search-button">Go</button>
  </div>
  
  <div className="search-right">
    <button className="email-button">Email</button>
    <button className="whatsapp-button">WhatsApp</button>
  </div>
</div>

  );
};

export default Searchbar;
