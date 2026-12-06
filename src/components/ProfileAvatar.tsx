import React, { useState } from 'react';
import { siteContent } from '../content/siteContent';

interface ProfileAvatarProps {
  sizeClass?: string;
  shape?: 'circle' | 'rounded';
  textSizeClass?: string;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  sizeClass = 'h-20 w-20 sm:h-24 sm:w-24',
  shape = 'rounded',
  textSizeClass = 'text-2xl sm:text-3xl',
}) => {
  const { personal } = siteContent;

  const sources = [
    personal.profileImageUrl,
    personal.profileImageFallbackUrl ?? null,
  ].filter((src): src is string => Boolean(src && src.trim().length > 0));

  const [sourceIndex, setSourceIndex] = useState(0);
  const activeSrc = sources[sourceIndex] ?? null;

  const radiusClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  if (!activeSrc) {
    return (
      <div
        role="img"
        aria-label={`${personal.fullName} monogram avatar`}
        className={`flex ${sizeClass} shrink-0 items-center justify-center ${radiusClass} border-2 border-[#22D3EE]/60 bg-[#0D1628] shadow-[0_0_24px_rgba(34,211,238,0.12)]`}
      >
        <span
          className={`font-display ${textSizeClass} font-bold tracking-wider text-[#22D3EE]`}
        >
          {personal.monogram}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${sizeClass} shrink-0 overflow-hidden ${radiusClass} border-2 border-[#22D3EE]/60 bg-[#0D1628] shadow-[0_0_24px_rgba(34,211,238,0.14)]`}
    >
      <img
        src={activeSrc}
        alt={personal.profileImageAlt}
        referrerPolicy="no-referrer"
        onError={() => setSourceIndex((prev) => prev + 1)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
};
