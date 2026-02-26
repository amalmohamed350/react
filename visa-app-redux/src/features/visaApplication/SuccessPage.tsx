import React from "react";
import { Link } from "react-router-dom";

const SuccessPage: React.FC = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Application Submitted Successfully!</h1>
    <p>Thank you for applying. We will process your visa soon.</p>
    <Link to="/">
      <button>Go to Homepage</button>
    </Link>
  </div>
);

export default SuccessPage;
