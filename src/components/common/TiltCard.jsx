import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

/**
 * Interactive 3D Tilt implementation (Desktop / fine-pointer devices only).
 * All hooks are strictly unconditional at the top level of this component.
 */
function InteractiveTiltCard({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  glare = true,
  glareOpacity = 0.15,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Normalized cursor coordinate [0, 1]
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Liquid smooth spring configuration
  const springConfig = { damping: 26, stiffness: 140, mass: 0.5 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Map normalized coordinates to rotation angles (degrees)
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  // Glare position & gradient (always called unconditionally)
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 320px at ${gx}% ${gy}%, rgba(255, 255, 255, 0.75), transparent 70%)`
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e) => {
    if (!rectRef.current) return;
    const rect = rectRef.current;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    x.set(clientX / rect.width);
    y.set(clientY / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rectRef.current = null;
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{ scale }}
      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      style={{
        transformStyle: isHovered ? 'preserve-3d' : 'flat',
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        perspective: isHovered ? 1000 : 'none',
        willChange: isHovered ? 'transform' : 'auto',
      }}
      className={`relative ${className}`}
      {...props}
    >
      {children}

      {/* Dynamic Specular Glare Reflection Sheen */}
      {glare && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden transition-opacity duration-300 z-30"
          style={{
            opacity: isHovered ? glareOpacity : 0,
            background: glareBackground,
          }}
        />
      )}
    </motion.div>
  );
}

/**
 * Modern 3D Tilt Card Component
 * Automatically renders a lightweight static container on touch/mobile devices (hover: none),
 * avoiding unnecessary motion hooks and preventing any conditional hook issues.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  glare = true,
  glareOpacity = 0.15,
  onClick,
  ...props
}) {
  const [canTilt] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return !window.matchMedia('(hover: none)').matches;
  });

  if (!canTilt) {
    return (
      <div onClick={onClick} className={`relative ${className}`} {...props}>
        {children}
      </div>
    );
  }

  return (
    <InteractiveTiltCard
      className={className}
      maxTilt={maxTilt}
      scale={scale}
      glare={glare}
      glareOpacity={glareOpacity}
      onClick={onClick}
      {...props}
    >
      {children}
    </InteractiveTiltCard>
  );
}
