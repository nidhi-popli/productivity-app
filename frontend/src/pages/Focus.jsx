import { useState } from "react";

export default function Focus() {
  const [minutes, setMinutes] = useState(25);

  return (
    <div className="page center">
      <h2>⏱ Focus Session</h2>
      <h1 style={{ fontSize: "64px", margin: "30px 0" }}>
        {minutes}:00
      </h1>
      <button onClick={() => setMinutes(25)}>Reset Session</button>
    </div>
  );
}
