import React from "react";
import "./ProfileSummary.css";

const ProfileSummary = ({ isCondensed }) => {
  return (
    <div
      className={`profile-summary ${
        isCondensed ? "profile-summary--condensed" : ""
      }`}
    >
      <div className="profile-summary__photo-wrapper">
        <img
          className="profile-summary__photo"
          src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg"
          alt="Portrait"
        />
      </div>

      <div className="profile-summary__info">
        <h1 className="profile-summary__name">Фамилия имя</h1>

        <div className="profile-summary__meta">
          <div className="profile-summary__meta-row">
            <span className="profile-summary__icon"></span>
            <span>May 10th, 1947 • January 15th, 2025</span>
          </div>
          <div className="profile-summary__meta-row">
            <span className="profile-summary__icon"></span>
            <span>г. Чебоксары</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSummary;