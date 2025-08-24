import { useState } from "react";

export default function RatingStars({ value = 0, onChange, size = "text-2xl" }) {
  const [hover, setHover] = useState(0);
  const stars = [1,2,3,4,5];
  return (
    <div className={`flex gap-1 ${size}`}>
      {stars.map(n => (
        <button
          key={n}
          type="button"
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange?.(n)}
          className={(hover >= n || value >= n) ? "text-yellow-500" : "text-gray-300"}
          aria-label={`${n} star`}
        >★</button>
      ))}
    </div>
  );
}
