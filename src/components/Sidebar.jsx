import React from "react";
import { FaHome, FaUserFriends, FaUsers, FaCog } from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            <span className="sidebar-avatar-icon">👤</span>
          </div>
        </div>
        <nav>
          <ul className="sidebar-menu">
            <li className="sidebar-menu-item active">
              <FaHome className="sidebar-icon" /> Dashboard
            </li>
            <li className="sidebar-menu-item">
              <FaUserFriends className="sidebar-icon" /> Lead
            </li>
            <li className="sidebar-menu-item">
              <FaUsers className="sidebar-icon" /> Meu Time
            </li>
            <li className="sidebar-menu-item config">
              <FaCog className="sidebar-icon" /> Config. Empresa
            </li>
          </ul>
        </nav>
      </div>
      <div className="sidebar-footer">
        <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User" className="sidebar-footer-img" />
        <div>
          <div className="sidebar-footer-name">Matheus Castelo</div>
          <div  className="sidebar-footer-email">castelo@gamil.com </div>
          
        </div>
      </div>
    </aside>
  );
}