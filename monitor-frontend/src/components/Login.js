import React, { useState } from "react";
import "../style/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import service from '../config'
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const API_URL = service.API_URL;
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e?.preventDefault();
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
      });
      const { token } = response?.data;
      if(response?.data?.response){
        toast.success("Login Successfully")
      }else{
        toast.error("Invalid Credentials")
      }
      localStorage.setItem("token", token);
      localStorage.setItem("isLoggedIn", "true");
      
      onLogin();
      navigate("/");
    } catch (err) {
      toast.error("Invalid Credentials")
      setError("Invalid credentials");
    }
  };
  return (
    <div className="bg-image d-flex justify-content-center align-items-center vh-100">
      <div className="login-card col-10 col-sm-8 col-md-6 col-lg-4 p-4">
        <h5 className="exim-heading">Exim Login</h5>
        <form onSubmit={handleLogin}>
          <div className="input-field">
            <i className="material-icons prefix">email</i>
            <input id="email" type="email" required onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="email">Email</label>
          </div>
          <div className="input-field position-relative">
            <i className="material-icons prefix">lock</i>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              onChange={(e) => setPassword(e?.target?.value)}
            />
            <label htmlFor="password">Password</label>
            <i
              className="material-icons eye-icon"
              onClick={() => setShowPassword((prev) => !prev)}
              style={{
                position: "absolute",
                right: "10px",
                top: "10px",
                cursor: "pointer",
              }}
            >
              {showPassword ? "visibility_off" : "visibility"}
            </i>
          </div>

          {error && <p className="text-danger text-center mt-2">{error}</p>}

          <div className="text-center mt-4">
            <button className="btn waves-effect waves-light blue darken-2" type="submit">
              <div className="Login-font">Login</div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
