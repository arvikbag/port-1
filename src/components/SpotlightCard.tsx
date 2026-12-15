import { MouseEvent, ReactNode, useRef, useState } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glowColor?: string;
  id?: string;
}

export function SpotlightCard({
  children,
  className = '',
  tilt = true,
  glowColor = 'rgba(59, 130, 246, 0.2)',
  id,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
  const [tiltStyle, setTiltStyle] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ x, y, active: true });

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -4.5;
      const ry = ((x / rect.width) - 0.5) * 4.5;
      setTiltStyle({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
    if (tilt) setTiltStyle({ rx: 0, ry: 0 });
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt
          ? `perspective(1000px) rotateX(${tiltStyle.rx}deg) rotateY(${tiltStyle.ry}deg)`
          : undefined,
        transition: spot.active
          ? 'transform 0.12s ease-out, border-color 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
      }}
      className={`neo-glass relative overflow-hidden rounded-3xl transition-colors hover:border-blue-400/35 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${spot.x}px ${spot.y}px, ${glowColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
