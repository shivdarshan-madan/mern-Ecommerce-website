import React from "react";
import { useNavigate } from "react-router-dom";
import './MainPage.css'
import { isTokenValid } from '../../../utils/auth';

const MainPage = () => {
  const navigate = useNavigate();

  //remove token from localstorage
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/account/login");
  };

  const handlePersonalDetailsClick = () => {
    const token = localStorage.getItem('token');
    const isLoggedIn = isTokenValid(token);
    if (isLoggedIn) {
      navigate("/account/me"); // go to account page if logged in
    } else {
      navigate('/account/login'); // go to login page if not logged in
    }
  };
  const handleAccountDetailsClick = () => {
    const token = localStorage.getItem('token');
    const isLoggedIn = isTokenValid(token);
    if (isLoggedIn) {
      navigate("/account/details"); // go to account page if logged in
    } else {
      navigate('/account/login'); // go to login page if not logged in
    }
  };

  return (
    <div className="account-main-container">
      <h1 className="account-header">Your Account</h1>

      <div className="card-container">
        <div className="account-card" onClick={handlePersonalDetailsClick}>
          <h2>Personal Details</h2>
          <p>View and update your personal information.</p>
        </div>

        <div className="account-card" onClick={handleAccountDetailsClick}>
          <h2>Account Details</h2>
          <p>Manage your account settings and preferences.</p>
        </div>
      </div>

      <button className="logout-big-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default MainPage;
