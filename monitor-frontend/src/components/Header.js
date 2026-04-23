import React from "react";
import "../style/Header.css";
import { useNavigate } from "react-router-dom";
import {handleSwagger} from "../service/apiService.js"
const Header = ({ onLogout }) => {

  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout()
  };
  const handleSwaggerClick = async () =>{
    const response = await handleSwagger();
    console.log("response",response)
  }
    // window.location.href = `${API_URL.replace(/\/api$/, '')}/api-docs`;

  return (
    <div className="header-container">
      <div className="logo-title-container">
        <img src="/favicon.ico" alt="Logo" className="dashboard-logo" />
        <h1 className="dashboard-header">
          <u>Exim Monitor</u>
        </h1>
      </div>
      <div className="d-flex gap-3 align-items-center">
        <button className="swagger-header" onClick={handleSwaggerClick}>
          Swagger Documentation 
        </button>
        <button className="logout-color" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>

  )
};

export default Header;
