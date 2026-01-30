import React from 'react';

interface LogoProps {
  className?: string;
  animated?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12 w-12" }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="200" 
      height="150" 
      viewBox="0 0 200 150" 
      className={className}
      role="img"
      aria-label="StackCont Logo"
    >
      {/* 
        Shape 1: Top-Left Bracket 
        Geometry: Rounded Outer Corner (Top-Left), Diagonal Cut at Bottom-Right of the shape.
        Cut Logic: Ends at line x + y = 150
      */}
      <path d="M120 40 L50 40 Q40 40 40 50 L40 75 Q40 85 50 85 L65 85 L85 65 L60 65 L60 60 L120 60 Z" fill="#FF6600"/>
      
      {/* 
        Shape 2: Bottom-Right Bracket
        Geometry: Rounded Outer Corner (Bottom-Right), Diagonal Cut at Top-Left of the shape.
        Cut Logic: Starts at line x + y = 160 (Creating a 10 unit diagonal gap)
      */}
      <path d="M40 110 L110 110 Q120 110 120 100 L120 75 Q120 65 110 65 L95 65 L75 85 L100 85 L100 90 L40 90 Z" fill="#FF6600"/>
      
      {/* 
        Shape 3: The Brace '}'
        Geometry: Unchanged from reference technical SVG.
      */}
      <path d="M140 40 H150 V45 C150 65 150 70 165 75 C150 80 150 85 150 105 V110 H140 V100 H145 C145 85 145 85 140 80 V70 C145 65 145 65 145 50 H140 V40 Z" fill="#FF6600"/>
    </svg>
  );
};

export default Logo;