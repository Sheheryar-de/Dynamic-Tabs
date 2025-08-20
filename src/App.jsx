import "./App.css";
import { useState } from "react";
import Name from "./Tabs/Name";
import Contact from "./Tabs/Contact";
import Submit from "./Tabs/Submit";

export default function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    secName: "",
    age: "",
    phone: "",
    idNum: "",
    address: "",
  });

  function goNext() {
    setActiveContentIndex((pre) => (pre < 2 ? pre + 1 : pre));
  }

  function goBack() {
    setActiveContentIndex((pre) => (pre > 0 ? pre - 1 : pre));
  }

  function handleSubmit() {
    if (
      !formData.name ||
      !formData.secName ||
      !formData.age ||
      !formData.phone ||
      !formData.idNum ||
      !formData.address
    ) {
      console.log("All fields are required!");
      return;
    }

    console.log(
      "Name: ",
      formData.name,
      "Second Name: ",
      formData.secName,
      "Age: ",
      formData.age,
      "Phone No: ",
      formData.phone,
      "ID Card Number: ",
      formData.idNum,
      "Address: ",
      formData.address
    );

    setFormData({
      name: "",
      secName: "",
      age: "",
      phone: "",
      idNum: "",
      address: "",
    });
  }
  return (
    <div>
      <header>
        <div>
          <h1>React.js</h1>
          <h3>Info of the User!</h3>
        </div>
      </header>

      <div id="tabs">
        <menu>
          <button
            className={activeContentIndex === 0 ? "active" : ""}
            onClick={() => setActiveContentIndex(0)}
          >
            Personal Info
          </button>
          <button
            className={activeContentIndex === 1 ? "active" : ""}
            onClick={() => setActiveContentIndex(1)}
          >
            Contact Info
          </button>
          <button
            className={activeContentIndex === 2 ? "active" : ""}
            onClick={() => setActiveContentIndex(2)}
          >
            Submit
          </button>
        </menu>
        <div id="tab-content">
          {activeContentIndex === 0 && (
            <Name
              handleNext={goNext}
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {activeContentIndex === 1 && (
            <Contact
              handleBack={goBack}
              handleNext={goNext}
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {activeContentIndex === 2 && (
            <Submit
              handleBack={goBack}
              formData={formData}
              setFormData={setFormData}
              handleSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
}
