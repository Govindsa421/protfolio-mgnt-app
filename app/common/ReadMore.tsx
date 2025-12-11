"use client";
import { useState } from "react";

export default function ReadMore({ text, min = 80 }) {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= min) return <p>{text}</p>;

  return (
    <div>
      <p className={`text-gray-500 ${expanded ? "" : "line-clamp-3 "}`}>
        {text}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className="text-green-600 text-sm mt-1 font-bold"
      >
        {expanded ? "Read less" : "Read full post"}
      </button>
    </div>
  );
}
