import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import { MdDashboard, MdGroups } from 'react-icons/md';
import { FaUserShield, FaBuilding, FaUserTie } from 'react-icons/fa';
import { HiUserGroup } from 'react-icons/hi';
import { AiOutlineProject } from 'react-icons/ai';
import { BsListCheck } from 'react-icons/bs';
import { IoBusinessOutline } from 'react-icons/io5';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="image">
        <img src="./images/175x65.png" alt="Align Desk"/>
      </div>
      {/* <h2 className="sidebar-title">Align Desk</h2> */}
      <ul className="sidebar-menu">
        <li>
          <Link to="/dashboard"><MdDashboard/>Dashboard</Link>
        </li>
        <li>
          <Link to="/admin"><FaUserShield />Admin</Link>
        </li>
        <li>
          <Link to="/company"><FaBuilding />Company</Link>
        </li>
        <li>
          <Link to="/manager"><FaUserTie />Manager</Link>
        </li>
        <li>
          <Link to="/employee"><HiUserGroup />Employee</Link>
        </li>
        <li>
          <Link to="/project"><AiOutlineProject />Project</Link>
        </li>
        <li>
          <Link to="/task"><BsListCheck />Task</Link>
        </li>
        <li>
          <Link to="/taskupdate"><BsListCheck />Task Update</Link>
        </li>
        <li>
          <Link to="/team"><MdGroups />Team</Link>
        </li>
        <li>
          <Link to="/subteam"><MdGroups />Sub Team</Link>
        </li>
        <li>
          <Link to="/department"><IoBusinessOutline/>Department</Link>
        </li>
        <li>
        <Link to="/fake"><IoBusinessOutline/>Fake</Link>
        </li>
        {/* <li>
          <Link to="/report">Report</Link>
        </li> */}

     
      </ul>
    </div>
  );
};

export default Sidebar;
