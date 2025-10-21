import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    education: "",
    job: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://your-backend.onrender.com/api/register", form);
      alert("Registered successfully!");
      setForm({ name: "", phone: "", education: "", job: "" });
    } catch (err) {
      alert("Error submitting form");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Registration Form</h1>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} required /><br />
        <label>Phone:</label>
        <input name="phone" value={form.phone} onChange={handleChange} required /><br />
        <label>Education:</label>
        <input name="education" value={form.education} onChange={handleChange} required /><br />
        <label>Job:</label>
        <input name="job" value={form.job} onChange={handleChange} required /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;
