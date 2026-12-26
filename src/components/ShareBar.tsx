import {useState} from 'react';
import {Check, Facebook, Link2, MessageCircle} from 'lucide-react';
import {buildFacebookShareUrl, buildWhatsAppShareUrl} from '../utils/boutique';

interface ShareBarProps {
  title: string;
  url: string;
  label?: string;
  compact?: boolean;
}

/**
 * Native 1-tap share links for WhatsApp and Facebook (plus Copy link).
 * Uses standard <a href> links so sharing works cleanly on mobile, desktop,
 * and inside embedded previews without relying on window.open.
 */
export function ShareBar({
  title,
  url,
  label = 'Share',
  compact = false,
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const whatsAppHref = buildWhatsAppShareUrl(title, url);
  const facebookHref = buildFacebookShareUrl(url);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2200);
  };

  const itemClass = compact
    ? 'inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]'
    : 'inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]';

  return (
    <div>
      {label ? (
        <p className={compact ? 'mb-2 text-xs text-[#5C534C]' : 'mb-2.5 text-xs font-medium text-[#5C534C]'}>
          {label}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className={itemClass}
          aria-label={`Share ${title} on WhatsApp`}
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#1F4438]" aria-hidden="true" />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
        <a
          href={facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          className={itemClass}
          aria-label={`Share ${title} on Facebook`}
        >
          <Facebook className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Facebook</span>
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className={itemClass}
          aria-label={`Copy link for ${title}`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-[#1F4438]" aria-hidden="true" />
              <span className="whitespace-nowrap">Copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Copy link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
