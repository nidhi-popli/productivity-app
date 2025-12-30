import { useState } from "react";

export default function Notes() {
  const [note, setNote] = useState("");

  return (
    <div className="page">
      <h2>🗒 Notes</h2>
      <textarea
        rows="12"
        placeholder="Write your thoughts here..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </div>
  );
}
