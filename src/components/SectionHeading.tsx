import React from 'react';
import { MotionReveal } from './MotionPrimitives';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  subtitle,
  id,
}) => {
  return (
    <MotionReveal y={10} className="mb-10 md:mb-12 max-w-3xl">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[#22D3EE] tabular-nums">
          {index}
        </span>
        <span className="h-px w-8 bg-[#24334D]" aria-hidden="true" />
      </div>
      <h2
        id={id}
        className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F8FAFC] text-balance"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </MotionReveal>
  );
};
