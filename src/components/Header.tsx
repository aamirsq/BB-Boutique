import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import type {AppRoute} from '../utils/boutique';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (hash: string) => void;
  onOpenGeneralInquiry: () => void;
}

const navItems = [
  {label: 'Home', hash: '#/', page: 'home'},
  {label: 'Shop', hash: '#/shop', page: 'shop'},
  {label: 'About', hash: '#/about', page: 'about'},
  {label: 'Contact', hash: '#/contact', page: 'contact'},
] as const;

export function Header({currentRoute, onNavigate, onOpenGeneralInquiry}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (hash: string) => {
    setMobileMenuOpen(false);
    onNavigate(hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DDD3] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#/');
          }}
          className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#1F1C1A] transition-colors hover:text-[#5B1C28]"
        >
          {siteConfig.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              currentRoute.page === item.page ||
              (item.page === 'shop' && currentRoute.page === 'product');
            return (
              <a
                key={item.page}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.hash);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap border-b py-1 text-sm transition-colors ${
                  isActive
                    ? 'border-[#5B1C28] font-medium text-[#5B1C28]'
                    : 'border-transparent text-[#5C534C] hover:border-[#E4DDD3] hover:text-[#1F1C1A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenGeneralInquiry}
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-[#5B1C28] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#43131C] md:inline-flex"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#1F1C1A] transition-colors hover:bg-[#F2EDE6] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E4DDD3] bg-[#FAF8F5] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                currentRoute.page === item.page ||
                (item.page === 'shop' && currentRoute.page === 'product');
              return (
                <a
                  key={item.page}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.hash);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-sm px-3 text-base transition-colors ${
                    isActive
                      ? 'bg-[#F2EDE6] font-medium text-[#5B1C28]'
                      : 'text-[#1F1C1A] hover:bg-[#F2EDE6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGeneralInquiry();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#5B1C28] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
            >
              Inquire on WhatsApp
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
