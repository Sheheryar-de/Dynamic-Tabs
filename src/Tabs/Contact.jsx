import React from "react";

function Contact({ handleNext, handleBack, formData, setFormData }) {
  return (
    <div>
      <label htmlFor="phone">Enter a phone number:</label>
      <br />
      <input
        type="tel"
        id="phone"
        name="phone"
        placeholder="123-45-678"
        pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"
        required
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      <br />
      <br />
      <label htmlFor="id">Enter Your ID:</label>
      <br />
      <input
        required
        id="id"
        placeholder="XXXXX-XXXXXXX-X"
        pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"
        type="text"
        value={formData.idNum}
        onChange={(e) => setFormData({ ...formData, idNum: e.target.value })}
      />
      <br /> <br />
      <button onClick={handleNext}>Next</button>
      <button onClick={handleBack}>Back</button>
    </div>
  );
}

export default Contact;
