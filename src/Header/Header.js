import { useState, useEffect } from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";
import { FaUserTie } from "react-icons/fa";

// Modal Component
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* <span className="close-button" onClick={onClose}>
          &times;
        </span> */}
        {children}
      </div>
    </div>
  );
};

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [role, setRole] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const closeDropdown = () => {
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    closeDropdown();
    navigate("/");
  };

  const openProfileModal = () => {
    closeDropdown();
    setIsModalOpen(true);
  };

  const closeProfileModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.role) {
      setRole(user.role);
    } else {
      setRole("Role not found.");
    }
  }, []);

  return (
    <div className="header">
      <div className="header-left">{/* Add logo if needed */}</div>
      <div className="header-right" onClick={toggleDropdown}>
        <span className="greeting">Hello {role},</span>
        <div className="profile-icon">
          <FaUserTie />
        </div>
      </div>

      {dropdownOpen && (
        <div className="dropdown">
          <ul>
            <li onClick={openProfileModal}>My Profile</li>
            <li onClick={handleLogout}>Logout</li>
          </ul>
        </div>
      )}

      {/* Profile Modal */}
      <Modal isOpen={isModalOpen} onClose={closeProfileModal}>
        <h2>My Profile</h2>
        <p>Role: {role}</p>

        <button onClick={closeProfileModal}>Close</button>
      </Modal>
    </div>
  );
};

export default Header;
