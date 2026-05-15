import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import { Outlet, useParams } from "react-router-dom";

function Profile() {
    let urldata = useParams();
    return (
        <div>
            <h1>Profile</h1>
            <img src="https://via.placeholder.com/150" alt="Profile" />
            <p>
                username: {urldata.username}
            </p>
            <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                <Link to={`/profile/${urldata.username}/posts`}>Posts</Link>
                <Link to={`/profile/${urldata.username}/reels`}>Reels</Link>
            </nav>
            {/* Outlet is used to render the nested routes */}
            <Outlet />
        </div >
    );
}

export default Profile;