import React from "react";
import "./App.css";

function Confirmation({ participants }) {
  return (
    <div>
      {participants.length > 0 && (
        <p>
          Last registration confirmed for{" "}
          <strong>{participants.at(-1).name}</strong>!
        </p>
      )}
    </div>
  );
}

export default Confirmation;
