import { useState } from "react";

function Inputter() {
  const [message, setMessage] = useState("Hello");

  function changeMessage() {
    setMessage("Welcome!");
  }

  return (
    <div>
      <h1>{message}</h1>
      <button onClick={changeMessage}>Change Message</button>
    </div>
  );
}
export default Inputter
