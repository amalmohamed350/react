import { useState } from "react";

 function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const switchTheme = () => {
    setDarkMode((!darkMode));
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#000",
        minHeight: "10vh",
        padding: "20px",
        transition: "0.3s",
      }}
    >
      <h1>{darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>

      <button onClick={switchTheme}>
        Switch to {darkMode? "Light" : "Dark"} Mode
      </button>
    </div>
  );
 }
export {ThemeToggle}


