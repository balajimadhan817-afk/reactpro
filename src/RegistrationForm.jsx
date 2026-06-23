import React, { useState } from "react";
import "./App.css";

function RegistrationForm({ participants, setParticipants }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const exists = participants.some(
      (p) => p.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      setMessage("⚠️😡😡 Participant already registered!");
      return;
    }

    const newParticipant = { name, email, mobile, gender };
    setParticipants([...participants, newParticipant]);
    setMessage("✅ Registration successful!");
    setName("");
    setEmail("");
    setMobile("");
    setGender("");
  };

  return (
    <div>
      <h2>Register for Workshop</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />

        <div className="gender-row">
          <h3>Gender :</h3>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
            />
            <h3>Male</h3>
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
            />
            <h3>Female</h3>
          </label>
        </div>

        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default RegistrationForm;
