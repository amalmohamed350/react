import React, { Fragment } from "react";
function Greetings(props) {
  return (
    <div style={{ backgroundColor: "lightblue", padding: "20px", borderRadius: "10px", margin: "20px" }}>
      <h1>
        Hello, {props.name} {props.surname}!
          </h1>
          <h2>This text was not here</h2>
    </div>
  );
}

export default Greetings;
