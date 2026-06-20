import { useState, useRef } from "react";

function CircleProgress({ value, label, color, size = 160 }) {
  const stroke = 12;
  const radius = size / 2;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  const strokeDashoffset =
    circumference - (value / 100) * circumference;

  return (
    <div style={{ textAlign: "center" }}>
      
      <svg height={size} width={size}>
        
        {/* Background circle */}
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        {/* Progress circle */}
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: "stroke-dashoffset 0.6s ease",
          }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        {/* Percentage text */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize={size * 0.18} // 🔥 dynamic scaling
          fontWeight="bold"
        >
          {value}%
        </text>
      </svg>

      {/* Label */}
      <p style={{ marginTop: "10px", fontWeight: "600" }}>
        {label}
      </p>
    </div>
  );
}

export default CircleProgress;