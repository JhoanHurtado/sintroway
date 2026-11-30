import React from 'react';

interface BrandLogoProps {
  size?: number;
}

/**
 * SintroWay mark: geometric S-way uniting origin (sand), flow (teal), and clear direction (turquoise).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="16" cy="16" r="15" fill="#0C2336" stroke="#14919B" strokeWidth="1.4" />
    {/* Lower S curve: origin & structure */}
    <path
      d="M10.5 21.5C12.5 23.8 19.5 23.8 21 20C22 17.5 19 16.3 16 16"
      stroke="#14919B"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Upper S curve: clarity & direction */}
    <path
      d="M16 16C13 15.7 10 14.5 11 12C12.5 8.2 19.5 8.2 21.5 10.5"
      stroke="#5EEAD4"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Origin & destination nodes */}
    <circle cx="10.2" cy="21.3" r="1.7" fill="#E6C99B" />
    <circle cx="21.8" cy="10.7" r="2" fill="#5EEAD4" />
  </svg>
);
