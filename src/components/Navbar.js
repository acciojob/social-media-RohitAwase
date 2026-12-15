import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Posts</Link>
      <Link to="/users">Users</Link>
      <Link to="/notifications">Notifications</Link>
    </nav>
  );
}

export default Navbar;
