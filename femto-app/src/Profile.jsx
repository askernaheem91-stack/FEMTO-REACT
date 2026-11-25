
import "./Profile.css";

function Profile(props) {
  return (
    <div className="profile-card">
        <h2> This I My Profile card</h2>
     

      <div className="profile-avatar">
        {props.name.charAt(0)}
      </div>

      <h2>{props.name}</h2>

      <p className="email">{props.email}</p>

      <p className="bio">{props.bio}</p>

      <button className="profile-btn">
        View Profile
      </button>

    </div>
  );
}

export default Profile;
