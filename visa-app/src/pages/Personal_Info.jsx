import { useNavigate } from "react-router-dom";

function PersonalInfo({ formData, setFormData }) {
  const navigate = useNavigate();

  if (!formData) return null; // safety check

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleNext(e) {
    e.preventDefault();
    navigate("/travel");
  }

  return (
    <form onSubmit={handleNext}>
      <h2>Personal Information</h2>

      <input
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
      /> <br />

      <input
        name="passport"
        placeholder="Passport Number"
        value={formData.passport}
        onChange={handleChange}
      /> <br />

      <input
        name="country"
        placeholder="Destination Country"
        value={formData.country}
        onChange={handleChange}
      /> <br />

      <button type="submit">Next</button>
    </form>
  );
}

export default PersonalInfo;
