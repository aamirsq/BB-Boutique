import {ArrowRight} from 'lucide-react';
import {BoutiqueImage} from '../components/BoutiqueImage';
import {siteConfig} from '../config/siteConfig';

interface AboutPageProps {
  onNavigate: (hash: string) => void;
  onOpenGeneralInquiry: () => void;
}

export function AboutPage({onNavigate, onOpenGeneralInquiry}: AboutPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#5C534C]">About {siteConfig.brandName}</p>
          <h1 className="mt-2 font-display text-4xl font-medium leading-tight text-[#1F1C1A] text-balance sm:text-5xl">
            {siteConfig.about.heading}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5C534C]">
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/shop');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#5B1C28] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
            >
              <span>Explore collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenGeneralInquiry}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]"
            >
              Ask a question
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-t-[180px] rounded-b-sm">
            <BoutiqueImage
              src={siteConfig.about.image}
              alt={siteConfig.about.imageAlt}
              fallbackTitle={siteConfig.brandName}
              objectPosition="center top"
              className="aspect-[3/4] w-full max-h-[600px]"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E4DDD3] pt-12 md:grid-cols-3">
        {siteConfig.about.highlights.map((item, idx) => (
          <div key={item.title}>
            <p className="font-display text-lg font-medium text-[#8C6B3D]">
              0{idx + 1}.
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#1F1C1A]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C534C]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
