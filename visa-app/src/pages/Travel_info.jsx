import { useNavigate } from "react-router-dom";

function TravelDetails({ formData, setFormData }) {
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleNext(e) {
    e.preventDefault();
    navigate("/review");
  }

  return (
    <form onSubmit={handleNext}>
      <h2>Travel Details</h2>

      <input
        type="date"
        name="arrivalDate"
        value={formData.arrivalDate}
        onChange={handleChange}
      />

      <input
        name="duration"
        placeholder="Duration of Stay (days)"
        value={formData.duration}
        onChange={handleChange}
      />

      <button type="submit">Next</button>
    </form>
  );
}

export default TravelDetails;
