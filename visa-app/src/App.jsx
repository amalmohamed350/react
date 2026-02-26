import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PersonalInfo from "./pages/Personal_Info";
import TravelDetails from "./pages/Travel_info";
import ReviewSubmit from "./pages/Review";

function App() {
  // formData lives here
  const [formData, setFormData] = useState({
    fullName: "",
    passport: "",
    country: "",
    arrivalDate: "",
    duration: "",
  });

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home formData={formData} setFormData={setFormData} />}
        />
        <Route
          path="/personal"
          element={
            <PersonalInfo formData={formData} setFormData={setFormData} />
          }
        />
        <Route
          path="/travel"
          element={
            <TravelDetails formData={formData} setFormData={setFormData} />
          }
        />
        <Route path="/review" element={<ReviewSubmit formData={formData} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
