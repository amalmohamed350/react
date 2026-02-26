import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";
import VisaForm from "../features/visaApplication/VisaForm";
import ReviewPage from "../features/visaApplication/ReviewPage";
import SuccessPage from "../features/visaApplication/SuccessPage";
import Userlist from "../features/visaApplication/Userlist";
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/visa-form" element={<VisaForm />} />
      <Route path="/review" element={<ReviewPage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/users" element={<Userlist/>} />
    </Routes>
  );
};

export default AppRoutes;
