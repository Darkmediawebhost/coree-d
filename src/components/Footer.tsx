import { ArrowDownToLine } from 'lucide-react';
import { buildHref, useRouter } from '../lib/router';
import { BrandMark } from './BrandMark';

export function Footer() {
  const { locale, content, navigate, toggleLocale } = useRouter();
  const year = new Date().getFullYear();

  return (
    <footer className="surface-void bg-[#0F1114] text-white">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4 flex flex-col items-start gap-5">
            <a
              href={buildHref('/', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex rounded-[10px] bg-[#010109] p-2.5"
            >
              <BrandMark tone="dark" variant="full" />
            </a>
            <p className="max-w-[36ch] text-[0.95rem] leading-relaxed text-[#9EA5B1]">
              {content.home.hero.subhead}
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <h2 className="mb-3 font-display text-[0.95rem] font-semibold text-white">
              {content.footer.servicesHeading}
            </h2>
            <ul className="flex flex-col">
              {content.servicesMenu.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildHref(item.path, locale)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="inline-flex min-h-[44px] items-center text-[0.9375rem] text-[#9EA5B1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h2 className="mb-3 font-display text-[0.95rem] font-semibold text-white">
              {content.footer.companyHeading}
            </h2>
            <ul className="flex flex-col">
              {[
                { href: '/about', label: content.nav.about },
                { href: '/industries', label: content.nav.industries },
                { href: '/quality-safety', label: content.nav.qualitySafety },
                { href: '/contact', label: content.nav.contact },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={buildHref(link.href, locale)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.href);
                    }}
                    className="inline-flex min-h-[44px] items-center text-[0.9375rem] text-[#9EA5B1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office */}
          <div className="md:col-span-4">
            <h2 className="mb-3 font-display text-[0.95rem] font-semibold text-white">
              {content.footer.officeHeading}
            </h2>
            <address className="not-italic flex flex-col gap-2.5 text-[0.9375rem] text-[#9EA5B1]">
              <p className="leading-relaxed">
                {content.meta.address}
                <br />
                {content.meta.cityCountry}
              </p>
              <p className="tabular-nums text-white">
                <a href={content.meta.phoneHref} className="hover:text-sky transition-colors">
                  {content.meta.phoneDisplay}
                </a>{' '}
                <span className="text-[#9EA5B1]">({content.meta.extension})</span>
              </p>
              <p>
                <a
                  href={`mailto:${content.meta.email}`}
                  className="text-sky hover:underline underline-offset-4 transition-colors"
                >
                  {content.meta.email}
                </a>
              </p>
            </address>

            <a
              href={content.meta.profilePdfUrl}
              download
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-medium text-white hover:text-sky transition-colors"
            >
              <span>{content.footer.profileLink}</span>
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[0.875rem] text-[#9EA5B1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {content.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span>{content.meta.domain}</span>
            <button
              type="button"
              onClick={toggleLocale}
              className="min-h-[44px] px-1 font-medium text-white hover:text-sky transition-colors"
            >
              {locale === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
