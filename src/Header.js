import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-left">
        {/* You can add a logo here if needed */}
      </div>
      <div className="header-right">
        <span className="greeting">Hello Admin</span>
        <div className="profile-icon">
          <img
            src="https://via.placeholder.com/40"
            alt="Profile"
            className="profile-image"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;