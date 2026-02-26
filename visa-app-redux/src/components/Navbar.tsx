import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => (
  <nav style={{ padding: "10px", background: "#eee" }}>
    <Link to="/">Home</Link> | <Link to="/visa-form">Apply</Link>
  </nav>
);

export default Navbar;
