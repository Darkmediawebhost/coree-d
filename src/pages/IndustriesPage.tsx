import { motion } from 'motion/react';
import { useState } from 'react';
import { ActionLink } from '../components/ActionLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { ServiceId } from '../content';
import { useRouter } from '../lib/router';
import { SECTOR_IMAGES } from '../lib/siteImages';

const EASE_LUX = [0.22, 1, 0.36, 1] as const;

type FilterValue = 'all' | ServiceId;

export function IndustriesPage() {
  const { content, navigate } = useRouter();
  const [filter, setFilter] = useState<FilterValue>('all');

  const filtered =
    filter === 'all'
      ? content.industries.entries
      : content.industries.entries.filter((entry) => entry.services.includes(filter));

  return (
    <div className="min-h-screen bg-white text-black">
      <section className="px-3 pt-4 md:px-5">
        <div className="rounded-[24px] bg-[#F5F7FA] px-5 py-14 md:rounded-[32px] md:px-12 md:py-20">
          <div className="mx-auto max-w-[1280px]">
            <Breadcrumbs
              tone="light"
              items={[
                { label: content.nav.breadcrumbHome, href: '/' },
                { label: content.nav.industries },
              ]}
            />
            <div className="max-w-3xl">
              <h1 className="type-h1 text-black">{content.industries.title}</h1>
              <p className="type-lead mt-5 text-[#454A52]">{content.industries.lead}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter sectors by capability">
              {(
                [
                  { id: 'all', label: content.industries.filterAll },
                  { id: 'connect', label: 'Connect' },
                  { id: 'compute', label: 'Compute' },
                  { id: 'secure', label: 'Secure' },
                ] as { id: FilterValue; label: string }[]
              ).map((btn) => {
                const active = filter === btn.id;
                return (
                  <motion.button
                    key={btn.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={active}
                    onClick={() => setFilter(btn.id)}
                    className={`min-h-[44px] rounded-[12px] border px-5 text-[0.9rem] font-bold transition-colors ${
                      active
                        ? 'border-transparent bg-signal-gradient text-white shadow-[0_10px_22px_-12px_rgba(139,81,252,0.6)]'
                        : 'border-[#E3E7ED] bg-white text-[#454A52] hover:border-[#375FE0] hover:text-[#375FE0]'
                    }`}
                  >
                    {btn.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry, idx) => {
              const photo = SECTOR_IMAGES[entry.id];
              return (
                <motion.article
                  key={`${filter}-${entry.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: idx * 0.05, ease: EASE_LUX }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3E7ED] bg-white transition-colors hover:border-blue-aa/40"
                >
                  {photo ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1114]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h2 className="type-h3 text-black">{entry.title}</h2>
                      <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-relaxed text-[#454A52]">
                        {entry.scopes.join(', ')}.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#E3E7ED] pt-5">
                      {entry.services.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => navigate(`/services/${srv}`)}
                          className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#E3E7ED] bg-[#F5F7FA] px-4 text-[0.875rem] font-semibold capitalize text-black transition-colors hover:border-blue-aa hover:text-blue-aa"
                        >
                          {srv}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-3 pb-5 md:px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_LUX }}
          className="rounded-[24px] bg-[#0F1114] px-6 py-16 text-center md:rounded-[32px] md:px-12 md:py-24"
        >
          <h2 className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[44px]">
            Discuss your sector requirements.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-relaxed text-white/70">
            Share your site environment, compliance rules, and target delivery schedule with our
            Al-Khobar execution team.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ActionLink href="/contact" variant="primary">
              {content.nav.discussProject}
            </ActionLink>
            <ActionLink href={content.meta.profilePdfUrl} variant="secondary-dark" download>
              {content.nav.downloadProfile}
            </ActionLink>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
