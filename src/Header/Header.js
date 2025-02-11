import { React, useState, useEffect } from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";
import { FaUserTie } from "react-icons/fa";
import { RxFontStyle } from "react-icons/rx";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();
  // Toggle the dropdown visibility
  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  // Close the dropdown if clicking outside
  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear(); // Clear all data from localStorage
    closeDropdown(); // Close the dropdown
    navigate("/ "); // Navigate to the login page
  };

  // Retrieve user role from localStorage
  useEffect(() => {
    // Retrieve the user object from localStorage
    const user = JSON.parse(localStorage.getItem("user"));

    // If user exists and has a role, set the role in state
    if (user && user.role) {
      setRole(user.role);
    } else {
      setRole("Role not found.");
    }
  }, []); // Empty dependency array ensures this runs once on component mount

  return (
    <div className="header">
      <div className="header-left">
        {/* You can add a logo here if needed */}
      </div>
      <div className="header-right" onClick={toggleDropdown}>
        <span className="greeting">Hello {role},</span>
        <div className="profile-icon">
          {/* <img
            src="https://via.placeholder.com/40"
            alt="Profile"
            className="profile-image"
          /> */}
          <FaUserTie />
        </div>
      </div>

      {dropdownOpen && (
        <div className="dropdown">
          <ul>
            <li
              onClick={() => {
                closeDropdown();
                alert("My Profile Clicked");
              }}
            >
              My Profile
            </li>
            <li onClick={handleLogout}>Logout</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
