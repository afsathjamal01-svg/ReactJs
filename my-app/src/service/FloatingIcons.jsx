import React from "react";
import "../Styles/FloatingIcons.css";
import phone from "../assets/icons/phone.webp"
import help from "../assets/icons/help.webp"
import chat from "../assets/icons/chat.webp"
const FloatingIcons = () => {
  return (
    <div className="floating-icons hide-mobile">

      <div className="float-item ">
        <img src={phone} alt="Buy On Phone" />
        <span>Buy On<br/>Phone</span>
      </div>

      <div className="float-item">
        <img src={help} alt="Expert Help" />
        <span>Get Expert<br/>Help</span>
      </div>

      <div className="float-chat">
        <img src={chat} alt="Chat" />
      </div>

    </div>
  );
};

export default FloatingIcons;
