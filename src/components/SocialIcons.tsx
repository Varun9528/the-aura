import React from 'react';
import { Globe, MapPin, MessageCircle, Play } from 'lucide-react';
import { SocialIconKey } from '../data/socialLinks';

interface SocialPlatformIconProps {
  icon: SocialIconKey;
  className?: string;
}

export const SocialPlatformIcon: React.FC<SocialPlatformIconProps> = ({
  icon,
  className = 'h-4 w-4',
}) => {
  switch (icon) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M14 9h3V5h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 18l1.6-6.5M10.5 13.5c.8 1.1 2.4 1.3 3.4.3 1.3-1.3 1.1-3.8-.5-4.7-1.7-1-4-.1-4.6 1.7-.3.9-.1 1.9.4 2.5" />
        </svg>
      );
    case 'youtube':
      return <Play className={className} aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'maps':
      return <MapPin className={className} aria-hidden="true" />;
    case 'website':
      return <Globe className={className} aria-hidden="true" />;
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 3.5c-2.6 0-4.2 1.8-4.2 4.3v2.5c-.7.2-1.5.1-1.8.6-.2.4.3.9 1.1 1.2-.5 1.4-1.7 2.4-3.1 2.8.4.7 1.3 1.1 2.4 1.2.4 1.2 1.2 2 2.4 2 .8 0 1.7-.4 3.2-.4s2.4.4 3.2.4c1.2 0 2-.8 2.4-2 1.1-.1 2-.5 2.4-1.2-1.4-.4-2.6-1.4-3.1-2.8.8-.3 1.3-.8 1.1-1.2-.3-.5-1.1-.4-1.8-.6V7.8C16.2 5.3 14.6 3.5 12 3.5z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M19 12a7 7 0 1 1-2.2-5.1M14.5 11.5c0-1.7-1-2.8-2.6-2.8-1.5 0-2.6 1-2.6 2.5 0 1.4 1 2.3 2.5 2.3 1.4 0 2.7-.8 2.7-2v2.2c0 1.2.8 2 1.9 2 1.4 0 2.6-1.4 2.6-3.7" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
  }
};
