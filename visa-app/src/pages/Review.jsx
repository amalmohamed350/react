import { useNavigate } from "react-router-dom";

function ReviewSubmit({ formData }) {
  const navigate = useNavigate();

  function handleSubmit() {
    alert("Visa Application Submitted!");
    navigate("/");
  }

  return (
    <div>
      <h2>Review Your Application</h2>
      <p>
        <strong>Name:</strong> {formData.fullName}
      </p>
      <p>
        <strong>Passport:</strong> {formData.passport}
      </p>
      <p>
        <strong>Country:</strong> {formData.country}
      </p>
      <p>
        <strong>Arrival Date:</strong> {formData.arrivalDate}
      </p>
      <p>
        <strong>Duration:</strong> {formData.duration} days
      </p>

      <button onClick={handleSubmit}>Submit Application</button>
    </div>
  );
}

export default ReviewSubmit;
