import React from "react";
import "../Styles/LoginPopup.css";
 import {useNavigate} from "react-router-dom"

const LoginPopup = ({ closePopup}) => {
  const navigate = useNavigate();
  return (
    <div className="login-popup ">
      <h3>Welcome</h3>
      <p>Register now and Get Exclusive Benefits !</p>

      <button
        className="login-btn"
        onClick={() => {
          closePopup();
          navigate("/login");
        }}
      >
        LOGIN/SIGNUP
      </button>
    </div>
  );
};

export default LoginPopup;
