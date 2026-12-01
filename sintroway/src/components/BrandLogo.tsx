import React from 'react';

interface BrandLogoProps {
  size?: number;
}

/**
 * SintroWay mark: floating data squares transitioning into an ordered grid.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 16 }) => (
  <img
    src="/favicon.svg"
    alt=""
    aria-hidden="true"
    style={{ height: size, width: 'auto' }}
    className="block shrink-0"
  />
);

interface BrandWordmarkProps {
  height?: number;
}

/**
 * SintroWay wordmark SVG (Montserrat SemiBold).
 */
export const BrandWordmark: React.FC<BrandWordmarkProps> = ({ height = 20 }) => (
  <img
    src="/SintroWay_brandboard_logo.svg"
    alt="SintroWay"
    style={{ height, width: 'auto' }}
    className="block shrink-0"
  />
);
