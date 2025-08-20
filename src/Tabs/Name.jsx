import React from "react";

function Name({ handleNext, formData, setFormData }) {
  return (
    <div>
      <label htmlFor="firstName">Enter First Name:</label>
      <br />
      <input
        required
        id="firstName"
        type="text"
        placeholder="Enter here..."
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <br />
      <br />
      <label htmlFor="secName">Enter Second Name:</label>
      <br />
      <input
        required
        id="secName"
        type="text"
        placeholder="Enter here..."
        value={formData.secName}
        onChange={(e) => setFormData({ ...formData, secName: e.target.value })}
      />
      <br />
      <br />
      <label htmlFor="age">Enter Your Age:</label>
      <br />
      <input
        required
        id="age"
        type="number"
        placeholder="Enter here..."
        value={formData.age}
        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
      />
      <br />
      <br />

      <button onClick={handleNext}>Next</button>
    </div>
  );
}

export default Name;
