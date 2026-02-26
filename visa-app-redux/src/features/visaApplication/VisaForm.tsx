import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setApplicant, setVisaType, addDocument } from "./visaSlice";
import type { AppDispatch } from "../../app/Store";

const VisaForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [visaType, setVisa] = useState("");
  const [document, setDocument] = useState("");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setApplicant({ firstName, lastName, email, passportNumber }));
    dispatch(setVisaType(visaType));
    if (document) dispatch(addDocument(document));
    navigate("/review");
  };

  return (
      <form onSubmit={handleNext} style={{ maxWidth: "400px", margin: "auto", display: "flex", flexDirection: "column", gap: "30px", padding: "20px", border: "12px solid #ccc", borderRadius: "15px", }}>
      <h2>Visa Application Form</h2>
      <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        required
      />
      <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        required
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        placeholder="Passport Number"
        value={passportNumber}
        onChange={(e) => setPassportNumber(e.target.value)}
        required
      />
      <select
        value={visaType}
        onChange={(e) => setVisa(e.target.value)}
        required
      >
        <option value="">Select Visa Type</option>
        <option value="tourist">Tourist</option>
        <option value="work">Work</option>
        <option value="student">Student</option>
      </select>
      <input
        placeholder="Upload Document Name"
        value={document}
        onChange={(e) => setDocument(e.target.value)}
      />
      <button type="submit">Next</button>
    </form>
  );
};

export default VisaForm;
