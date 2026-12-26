import {useEffect, useRef, useState} from 'react';
import {Check, Copy, MessageCircle, X} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {buildWhatsAppUrl} from '../utils/boutique';

interface InquiryModalProps {
  open: boolean;
  title: string;
  message: string;
  notice?: string;
  onClose: () => void;
}

/**
 * Accessible dialog shown when WhatsApp (or social accounts) have not yet been
 * filled in inside src/config/siteConfig.ts, letting visitors copy the prefilled
 * message and reminding the owner exactly where to enter their real number.
 */
export function InquiryModal({open, title, message, notice, onClose}: InquiryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  const liveWhatsAppUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, message);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open) {
      setCopied(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="inquiry-modal-title"
      className="m-auto w-[min(92vw,32rem)] rounded-sm border border-[#E4DDD3] bg-[#FAF8F5] p-0 text-[#1F1C1A] shadow-xl backdrop:bg-[#1F1C1A]/45"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="inquiry-modal-title" className="font-display text-2xl font-semibold text-[#1F1C1A]">
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#5C534C]">
              {notice ||
                'Add your real WhatsApp number in src/config/siteConfig.ts to open WhatsApp directly.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#5C534C] transition-colors hover:bg-[#F2EDE6] hover:text-[#1F1C1A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] p-4">
          <p className="text-xs font-medium text-[#5C534C]">Prefilled inquiry message</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1F1C1A]">
            {message}
          </pre>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#5B1C28] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Message copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy message
              </>
            )}
          </button>

          {liveWhatsAppUrl ? (
            <a
              href={liveWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#1F4438] bg-[#1F4438] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#17342b]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Open WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:bg-[#F2EDE6]"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
