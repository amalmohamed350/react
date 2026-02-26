import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "10px",
        borderBottom: "1px solid gray",
      }}
    >
      <Link to="/">Home</Link>
      <Link to="/personal">Personal Info</Link>
      <Link to="/travel">Travel Details</Link>
      <Link to="/review">Review</Link>
    </nav>
  );
}

export default Navbar;
