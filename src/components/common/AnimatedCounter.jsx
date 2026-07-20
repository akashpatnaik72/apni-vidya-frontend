import React, { useEffect, useState } from 'react';

export const AnimatedCounter = ({ value, duration = 1000 }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    // If non-numeric (e.g. "99.84 %ile" or "Rank #1"), render directly with subtle entrance
    const numericStr = String(value).replace(/[^0-9.]/g, '');
    const targetNum = parseFloat(numericStr);

    if (isNaN(targetNum)) {
      setDisplayValue(value);
      return;
    }

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = progress * targetNum;

      if (String(value).includes('₹')) {
        setDisplayValue(`₹${current.toFixed(1)}L`);
      } else if (String(value).includes('%')) {
        setDisplayValue(`${current.toFixed(1)}%`);
      } else if (Number.isInteger(targetNum)) {
        setDisplayValue(Math.floor(current).toLocaleString());
      } else {
        setDisplayValue(current.toFixed(1));
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{displayValue}</span>;
};
