import React from "react";
import { useLocation } from "react-router";

const UserProfile = () => {
  // const { state } = useLocation();
  // console.log(location);

  const userData = JSON.parse(localStorage.getItem("userData"))
  const user = userData?.user

  if(!user) return <p>No profile exists</p>

  return (
    <div className="profile-container">
          <h2>user profile</h2>
          <div className="profile-info">
            <p>
              <span className="profile-label">Name:</span> {user.name}
            </p>
            <p>
              <span className="profile-label">Email:</span> {user.email}
            </p>
            <p>
              <span className="profile-label">City:</span> {user.city}
            </p>
          </div>
    </div>
  );
};

export default UserProfile;