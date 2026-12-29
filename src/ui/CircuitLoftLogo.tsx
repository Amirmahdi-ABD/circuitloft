/**
 * CircuitLoft — Bespoke Modern Geometric C·L PCB Trace Brand Mark
 *
 * Pure vector SVG monogram combining a smooth rounded-corner PCB "C" trace,
 * interlocking architectural "L" trace, and dual copper via pads inside a modern squircle.
 * Adapts automatically to Dark/Light surfaces and any custom Accent color.
 */

import React from 'react';

export interface CircuitLoftLogoProps {
  size?: number;
  className?: string;
}

export const CircuitLoftLogo: React.FC<CircuitLoftLogoProps> = React.memo(
  ({ size = 22, className }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="7.5"
        fill="var(--bg-panel-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
      />
      <path
        d="M22.5 8.75 H12.5 C10 8.75 8.75 10 8.75 12.5 V19.5 C8.75 22 10 23.25 12.5 23.25 H19.25"
        stroke="var(--text-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.25 12.75 V18.25 C15.25 18.8 15.7 19.25 16.25 19.25 H22.5"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="23"
        cy="8.75"
        r="2.1"
        fill="var(--bg-panel-elevated)"
        stroke="var(--text-primary)"
        strokeWidth="1.75"
      />
      <circle cx="23" cy="19.25" r="2.3" fill="var(--accent)" />
    </svg>
  )
);
