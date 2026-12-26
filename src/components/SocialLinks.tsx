import {ExternalLink, Facebook, Instagram, MessageCircle} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {isValidExternalUrl} from '../utils/boutique';

interface SocialLinksProps {
  onOpenWhatsApp: () => void;
  onUnconfiguredSocial: (platform: string) => void;
  compact?: boolean;
  showInstagram?: boolean;
}

export function SocialLinks({
  onOpenWhatsApp,
  onUnconfiguredSocial,
  compact = false,
  showInstagram = true,
}: SocialLinksProps) {
  const hasFacebook = isValidExternalUrl(siteConfig.facebookUrl);
  const hasInstagram = isValidExternalUrl(siteConfig.instagramUrl);

  const buttonClasses = compact
    ? 'inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]'
    : 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]';

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={onOpenWhatsApp}
        className={buttonClasses}
      >
        <MessageCircle className="h-4 w-4 shrink-0 text-[#1F4438]" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </button>

      {hasFacebook ? (
        <a
          href={siteConfig.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses}
        >
          <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Facebook</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onUnconfiguredSocial('Facebook')}
          className={buttonClasses}
        >
          <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Facebook</span>
        </button>
      )}

      {showInstagram ? (
        hasInstagram ? (
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses}
          >
            <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Instagram</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onUnconfiguredSocial('Instagram')}
            className={buttonClasses}
          >
            <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Instagram</span>
          </button>
        )
      ) : null}
    </div>
  );
}
