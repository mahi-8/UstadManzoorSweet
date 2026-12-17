import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

/**
 * Aceternity-inspired warm ambient animated background for deep chocolate hero surfaces.
 * Animates only compositor properties (transform & opacity) and respects prefers-reduced-motion.
 */
export function WarmAmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural grid lines with radial fade */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(214, 169, 92, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 169, 92, 0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Primary sweeping golden aurora beam */}
      <div
        className="animate-beam-drift absolute -top-1/3 left-[-12%] h-[155%] w-[68%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(214, 169, 92, 0.30) 0%, rgba(184, 134, 53, 0.10) 45%, transparent 72%)',
        }}
      />

      {/* Secondary warm amber accent glow behind showcase media */}
      <div
        className="animate-gentle-float absolute -bottom-20 right-[-6%] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 169, 92, 0.28) 0%, rgba(150, 106, 36, 0.08) 55%, transparent 75%)',
        }}
      />

      {/* Floating warm saffron-gold embers (compositor-only motion) */}
      {[
        { left: '10%', top: '24%', size: 5, delay: 0, duration: 7 },
        { left: '26%', top: '72%', size: 4, delay: 1.2, duration: 9 },
        { left: '46%', top: '18%', size: 6, delay: 0.6, duration: 8 },
        { left: '64%', top: '64%', size: 4, delay: 2.0, duration: 10 },
        { left: '82%', top: '26%', size: 5, delay: 1.1, duration: 8.5 },
        { left: '92%', top: '54%', size: 4, delay: 0.4, duration: 7.5 },
      ].map((dot, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full bg-[#d6a95c]"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          initial={{ opacity: 0.15, y: 0 }}
          animate={{ opacity: [0.15, 0.6, 0.15], y: [0, -28, 0] }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Aceternity-inspired Spotlight Card with gentle golden hover tracking
 * and single-elevation hairline border.
 */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-[#24150f]/12 bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-[#24150f]/8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(184, 134, 53, 0.14), transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}

/**
 * Subtle editorial text reveal for hero display headlines.
 */
export function TextReveal({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.h1
      initial={{ opacity: 0.01, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={{ textWrap: 'balance' }}
    >
      {text}
    </motion.h1>
  );
}

/**
 * Aceternity-inspired Glowing Golden Border CTA button.
 */
export function GlowingGoldButton({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl p-[1.5px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6a95c] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#d6a95c] via-[#f7dfab] to-[#b88635] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-[10px] bg-[#b88635] px-6 text-sm font-semibold text-white transition-colors duration-150 group-hover:bg-[#a67628] whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}
