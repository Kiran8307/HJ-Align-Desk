import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Align Desk</h2>
      <ul className="sidebar-menu">
        <li>
       
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/admin">Admin</Link>
        </li>
        <li>
          <Link to="/company">Company</Link>
        </li>
        <li>
          <Link to="/manager">Manager</Link>
        </li>
        <li>
          <Link to="/employee">Employee</Link>
        </li>
        <li>
          <Link to="/project">Project</Link>
        </li>
        <li>
          <Link to="/task">Task</Link>
        </li>
        <li>
          <Link to="/team">Team</Link>
        </li>
        <li>
          <Link to="/department">Department</Link>
        </li>
        <li>
          <Link to="/report">Report</Link>
        </li>

        <li>
          <a href="#help">Help</a>
        </li>
        <li>
          <a href="#logout">Logout</a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
