import React from "react";

function Submit({ handleBack, formData, setFormData, handleSubmit }) {
  return (
    <>
      <label htmlFor="address">Enter Address:</label>
      <br />
      <input
        required
        type="text"
        id="address"
        placeholder="Enter here..."
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
      />
      <br />
      <br />

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={handleBack}>Back</button>
    </>
  );
}

export default Submit;
