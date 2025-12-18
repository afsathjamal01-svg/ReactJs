 import React, { useState } from "react";
import "../Styles/AccountPage.css";

const AccountPage = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [activeTab, setActiveTab] = useState("profile"); // default screen

  return (
    <div className="account-container">

      {/* DESKTOP SIDEBAR */}
      <div className="account-sidebar">
        <h3 className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
          My Profile 
        </h3>
        <hr />
        <p className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
          My Orders
        </p>
        <p className={activeTab === "wallet" ? "active" : ""} onClick={() => setActiveTab("wallet")}>
          My Wallet
        </p>
      </div>

      {/* MOBILE TOP MENU */}
      <div className="mobile-menu">
        <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
           my Profile
        </button>

        <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
           my Orders
        </button>

        <button className={activeTab === "wallet" ? "active" : ""} onClick={() => setActiveTab("wallet")}>
           my Wallet
        </button>
      </div>

      {/* RIGHT CONTENT */}
      <div className="account-details">

        {activeTab === "profile" && (
          <>
            <div className="details-header">
              <h2>My Details</h2>
              <button>Edit</button>
            </div>

            <div className="details-box">
              <p><strong>Name:</strong> {user?.name}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Mobile Number:</strong> {user?.mobile || "Not Added"}</p>
              <p><strong>Date of Birth:</strong> {user?.dob || "Not Added"}</p>
            </div>

            <div className="address-section">
              <h3>Add an Address for Smoother Checkout</h3>
              <button className="add-btn">Add New Address</button>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <div className="details-box">
            <h2>My Orders</h2>
            <p>You haven't placed any orders yet.</p>
          </div>
        )}

        {activeTab === "wallet" && (
          <div className="details-box">
            <h2>My Wallet</h2>
            <p>Wallet Balance: ₹0</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default AccountPage;
