import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { submitApplication, resetApplication } from "./visaSlice";
import type { RootState, AppDispatch } from "../../app/Store";

const ReviewPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { applicant, visaType, documents } = useSelector(
    (state: RootState) => state.visa,
  );

  const handleSubmit = () => {
    dispatch(submitApplication());
    navigate("/success");
  };

  const handleEdit = () => {
    navigate("/visa-form");
  };

  const handleReset = () => {
    dispatch(resetApplication());
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Review Your Application</h2>
      <p>
        Name: {applicant.firstName} {applicant.lastName}
      </p>
      <p>Email: {applicant.email}</p>
      <p>Passport: {applicant.passportNumber}</p>
      <p>Visa Type: {visaType}</p>
      <p>Documents: {documents.join(", ") || "None"}</p>

      <button onClick={handleEdit}>Edit</button>
      <button onClick={handleSubmit}>Submit Application</button>
      <button onClick={handleReset}>Cancel</button>
    </div>
  );
};

export default ReviewPage;
