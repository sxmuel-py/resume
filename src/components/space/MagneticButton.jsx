import React, { useRef, useState } from "react";

export function MagneticButton({
  as = "button",
  className = "",
  style = {},
  children,
  strength = 0.22,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, filter 0.2s ease"
            : "transform 0.08s linear, box-shadow 0.25s ease, filter 0.2s ease",
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function PurpleBrushUnderline({ className = "" }) {
  return (
    <svg
      className={`purple-underline-svg ${className}`}
      viewBox="0 0 180 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M4 12.5C46 5.5 118 3.5 176 8.5"
        stroke="url(#brushGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M22 15.5C68 11.2 124 10.5 162 12.2"
        stroke="rgba(167, 139, 250, 0.45)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="brushGrad" x1="4" y1="10" x2="176" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="0.55" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
