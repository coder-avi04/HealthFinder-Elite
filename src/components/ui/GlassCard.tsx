/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { cn } from '../../lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  useTilt?: boolean;
  [key: string]: any;
}

export function GlassCard({ children, className, delay = 0, useTilt = true }: GlassCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!useTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        rotateX: useTilt ? rotateX : 0,
        rotateY: useTilt ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "relative overflow-hidden bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[32px] group",
        className
      )}
    >
      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 z-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"
        style={{
          transform: "translateZ(50px)",
        }}
      />
      
      {/* Content */}
      <div className="relative z-10" style={{ transform: "translateZ(75px)" }}>
        {children}
      </div>

      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
    </motion.div>
  );
}
