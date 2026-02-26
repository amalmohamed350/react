import React from "react";
import { Link } from "react-router-dom";

const Homepage: React.FC = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Welcome to Online Visa Application</h1>
    <Link to="/visa-form">
      <button>Start Application</button>
    </Link>
  </div>
);

export default Homepage;
