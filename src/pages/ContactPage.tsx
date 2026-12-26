import {ShareBar} from '../components/ShareBar';
import {SocialLinks} from '../components/SocialLinks';
import {siteConfig} from '../config/siteConfig';
import {getShareableSiteUrl} from '../utils/boutique';

interface ContactPageProps {
  onSendGeneralInquiry: (topic: string, note: string) => void;
  onUnconfiguredSocial: (platform: string) => void;
}

export function ContactPage({onSendGeneralInquiry, onUnconfiguredSocial}: ContactPageProps) {
  const siteUrl = getShareableSiteUrl();

  return (
    <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="border-b border-[#E4DDD3] pb-10">
        <p className="text-xs font-medium text-[#5C534C]">Contact {siteConfig.brandName}</p>
        <h1 className="mt-2 font-display text-4xl font-medium text-[#1F1C1A] text-balance sm:text-5xl">
          {siteConfig.contact.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C534C]">
          {siteConfig.contact.intro}
        </p>

        <div className="mt-8">
          <SocialLinks
            showInstagram={false}
            onOpenWhatsApp={() => onSendGeneralInquiry('General question', '')}
            onUnconfiguredSocial={onUnconfiguredSocial}
          />
        </div>
      </div>

      <p className="mt-8 text-sm leading-relaxed text-[#5C534C]">
        {siteConfig.contactInfoLine}
      </p>

      <div className="mt-8 border-t border-[#E4DDD3] pt-7">
        <ShareBar
          label={`Share ${siteConfig.brandName}`}
          title={`${siteConfig.brandName} — ${siteConfig.tagline}`}
          url={siteUrl}
        />
      </div>
    </section>
  );
}
