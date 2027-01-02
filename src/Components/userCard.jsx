import React from "react";

const UserCard = ({ user }) => {
  console.log("user", user);
  return (
    <div className="card bg-base-300 w-96 shadow-sm mb-5">
      <figure>
        <img src={user?.photoUrl} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{user?.firstName + " " + user?.lastName}</h2>
        <p>{user?.about}</p>
        <div className="card-actions justify-center m-4">
          <button className="btn btn-secondary">Ignore</button>
          <button className="btn btn-primary">Interested</button>
        </div>
      </div>
    </div>
  );
};
export default UserCard;
