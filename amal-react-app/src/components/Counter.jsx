import { useState } from "react";

 export function Tiriye() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: "lightgray", padding: "20px", borderRadius: "10px", margin: "20px" }}> 
      <h2>Counter: {count}</h2>
          <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}
