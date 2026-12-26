import {siteConfig} from '../config/siteConfig';
import {getShareableSiteUrl} from '../utils/boutique';
import {ShareBar} from './ShareBar';
import {SocialLinks} from './SocialLinks';

interface FooterProps {
  onNavigate: (hash: string) => void;
  onOpenGeneralInquiry: () => void;
  onNotifyUnconfiguredSocial: (platform: string) => void;
}

export function Footer({
  onNavigate,
  onOpenGeneralInquiry,
  onNotifyUnconfiguredSocial,
}: FooterProps) {
  const year = new Date().getFullYear();
  const siteUrl = getShareableSiteUrl();

  return (
    <footer className="border-t border-[#E4DDD3] bg-[#F2EDE6]/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-[#1F1C1A]">
              {siteConfig.brandName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5C534C]">
              {siteConfig.tagline}. Styling questions and inquiries are handled personally over
              WhatsApp and Facebook.
            </p>
            <div className="mt-5">
              <ShareBar
                compact
                label="Share this boutique"
                title={`${siteConfig.brandName} — ${siteConfig.tagline}`}
                url={siteUrl}
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[#1F1C1A]">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-[#5C534C]">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/');
                  }}
                  className="hover:text-[#5B1C28]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/shop');
                  }}
                  className="hover:text-[#5B1C28]"
                >
                  Collection
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/about');
                  }}
                  className="hover:text-[#5B1C28]"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/contact');
                  }}
                  className="hover:text-[#5B1C28]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#1F1C1A]">Connect</p>
            <div className="mt-3">
              <SocialLinks
                onOpenWhatsApp={onOpenGeneralInquiry}
                onUnconfiguredSocial={onNotifyUnconfiguredSocial}
                showInstagram={false}
                compact
              />
            </div>
            <p className="mt-4 text-xs text-[#5C534C]">{siteConfig.locationNote}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E4DDD3] pt-6 text-xs text-[#5C534C] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          {siteConfig.showDemoNotice ? (
            <p>Demo catalog — update contact details and products before publishing.</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
