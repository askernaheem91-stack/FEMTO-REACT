import React from "react";

function Profile({ user }) {
  return (
    <div>
      <h1>My Profile</h1>

      <h2>Welcome, {user.name}!</h2>

      <hr />

      <h3>Personal Details</h3>

      <p>Name: {user.name}</p>

      <p>Email: {user.email}</p>

      <p>Phone: {user.phone}</p>

      <button onClick={() => {
        localStorage.removeItem("user");
        window.location.reload();
      }}>
        Logout
      </button>
    </div>
  );
}

export default Profile;