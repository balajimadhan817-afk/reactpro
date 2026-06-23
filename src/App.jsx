import React, { useState } from "react";
import RegistrationForm from "./RegistrationForm.jsx";
import ParticipantList from "./ParticipantList.jsx";
import Confirmation from "./Confirmation.jsx";
import "./App.css";

function App() {
  const [participants, setParticipants] = useState([]);

  return (
    <div className="container">
      <h1>Workshop Registration & Confirmation</h1>
      <RegistrationForm
        participants={participants}
        setParticipants={setParticipants}
      />
      <Confirmation participants={participants} />
      <ParticipantList participants={participants} />
    </div>
  );
}

export default App;
