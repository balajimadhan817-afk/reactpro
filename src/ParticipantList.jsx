import React from "react";
import "./App.css";

function ParticipantList({ participants }) {
  return (
    <div>
      <h3>Registered Participants</h3>
      <ul>
        {participants.map((p, index) => (
          <li key={index}>
            {p.name} --{p.gender}--{p.email}--{p.mobile}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ParticipantList;
