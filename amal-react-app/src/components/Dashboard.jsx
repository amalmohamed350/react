import { useState } from "react";

function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>{isLoggedIn ? "Markale soo dhawoow!" : "Fadlan login garay!"}</h1>

      <button onClick={() => setIsLoggedIn((prev) => !prev)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}
export default Dashboard
