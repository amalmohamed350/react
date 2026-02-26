import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./pages/AppRoutes";

const App: React.FC = () => (
  <div>
    <Navbar />
    <AppRoutes />
  </div>
);

export default App;
