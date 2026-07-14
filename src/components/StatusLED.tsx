import React, { useEffect, useRef } from 'react';

interface StatusLEDProps {
  className?: string;
}

export default function StatusLED({ className = "h-2.5 w-2.5" }: StatusLEDProps) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    
    // Mode: 'idle' | 'morse'
    let mode: 'idle' | 'morse' = 'idle';
    let morseStartTime = 0;
    
    // Random initial delay of 45-90 seconds for Morse code sequence
    let nextMorseTime = performance.now() + 45000 + Math.random() * 45000;
    
    // Flicker tracking for hardware simulation
    let flickerEndTime = 0;
    let flickerIntensity = 1.0;

    // Morse sequence keyframes for "SOC" (... --- -.-.)
    // 1 unit = 200ms
    // Dot = 1 unit (200ms), Dash = 3 units (600ms)
    // Intra-character gap = 1 unit (200ms), Inter-character gap = 3 units (600ms)
    const morseSequence = [
      // S: . (200)
      { start: 0, end: 200, value: 1 },
      { start: 200, end: 400, value: 0 },
      // S: . (200)
      { start: 400, end: 600, value: 1 },
      { start: 600, end: 800, value: 0 },
      // S: . (200)
      { start: 800, end: 1000, value: 1 },
      
      // Gap S -> O (600ms)
      { start: 1000, end: 1600, value: 0 },
      
      // O: - (600)
      { start: 1600, end: 2200, value: 1 },
      { start: 2200, end: 2400, value: 0 },
      // O: - (600)
      { start: 2400, end: 3000, value: 1 },
      { start: 3000, end: 3200, value: 0 },
      // O: - (600)
      { start: 3200, end: 3800, value: 1 },
      
      // Gap O -> C (600ms)
      { start: 3800, end: 4400, value: 0 },
      
      // C: - (600)
      { start: 4400, end: 5000, value: 1 },
      { start: 5000, end: 5200, value: 0 },
      // C: . (200)
      { start: 5200, end: 5400, value: 1 },
      { start: 5400, end: 5600, value: 0 },
      // C: - (600)
      { start: 5600, end: 6200, value: 1 },
      { start: 6200, end: 6400, value: 0 },
      // C: . (200)
      { start: 6400, end: 6600, value: 1 }
    ];
    const morseTotalDuration = 6600;

    const updateLED = (time: number) => {
      let opacity = 0.85;
      let glowScale = 1.5;

      if (mode === 'morse') {
        const elapsed = time - morseStartTime;
        if (elapsed >= morseTotalDuration) {
          mode = 'idle';
          nextMorseTime = time + 45000 + Math.random() * 45000; // 45-90 seconds random interval
        } else {
          const activeSegment = morseSequence.find(seg => elapsed >= seg.start && elapsed < seg.end);
          const morseVal = activeSegment ? activeSegment.value : 0;
          
          if (morseVal === 1) {
            opacity = 1.0;
            glowScale = 1.8;
          } else {
            // Brightness pulses rather than obvious binary on/off.
            // Drops down to a subtle dim glow state of 0.45.
            opacity = 0.45;
            glowScale = 1.1;
          }
        }
      }

      if (mode === 'idle') {
        if (time >= nextMorseTime) {
          mode = 'morse';
          morseStartTime = time;
        } else {
          // 1. Subtle, natural heartbeat-style breathing (cycle ~3.5s)
          const breathing = Math.sin(time / 550) * 0.08;
          opacity = 0.82 + breathing; // Opacity fluctuates between 0.74 and 0.90
          glowScale = 1.5 + breathing * 0.5;

          // 2. Hardware simulation: Occasional quick, realistic flickers
          if (time < flickerEndTime) {
            opacity *= flickerIntensity;
            glowScale *= (0.5 + flickerIntensity * 0.5);
          } else {
            // Check for spontaneous flicker entry (approx once every few seconds)
            if (Math.random() < 0.006) {
              const duration = 40 + Math.random() * 120;
              flickerEndTime = time + duration;
              flickerIntensity = 0.55 + Math.random() * 0.3; // subtle, realistic flicker dip
            }
          }
        }
      }

      // Fast direct style updates without triggering heavy React component renders
      if (outerRef.current) {
        outerRef.current.style.opacity = (opacity * 0.4).toFixed(3);
        outerRef.current.style.transform = `scale(${glowScale.toFixed(3)})`;
      }
      if (innerRef.current) {
        innerRef.current.style.opacity = opacity.toFixed(3);
        innerRef.current.style.filter = `drop-shadow(0 0 ${(4 * opacity).toFixed(1)}px rgba(16, 185, 129, 0.9))`;
      }

      animationFrameId = requestAnimationFrame(updateLED);
    };

    animationFrameId = requestAnimationFrame(updateLED);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <span className={`relative flex ${className} shrink-0`}>
      <span 
        ref={outerRef} 
        className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-40 transition-none"
        style={{ transform: 'scale(1.5)' }}
      />
      <span 
        ref={innerRef} 
        className="relative inline-flex rounded-full h-full w-full bg-emerald-500 transition-none"
      />
    </span>
  );
}
