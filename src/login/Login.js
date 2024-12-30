import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="image-section">
        <img src="./images/login.png" alt="Login Illustration" />
      </div>
      <div className="form-section">
        <div className="logo">Align Desk</div>
        <h2>Log in</h2>
        <div className="input-field">
          <input type="text" placeholder="Email" />
          <input type="password" placeholder="Password" />
        </div>
        <button className="submit-button" onClick={()=>navigate('/dashboard')}>Log in new</button>
      </div>
    </div>
  );
};

export default Login;
