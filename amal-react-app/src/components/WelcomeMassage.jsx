import { useState } from "react";

function WelcomeBack() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return (
      <div>
        <h1>Welcome back!</h1>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Please login</h1>
      <button onClick={() => setIsLoggedIn(true)}>Login</button>
    </div>
  );
}
export default WelcomeBack
