import React, { useState, useEffect } from "react";
import "../Styles/TopStrip.css";

function TopStrip({ messages }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [messages]);

  return (
    <div className="top-strip">
      {messages[index]}
    </div>
  );
}

export default TopStrip;
