import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { ActionLink } from '../components/ActionLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useRouter } from '../lib/router';
import { SITE_IMAGES } from '../lib/siteImages';

const EASE_LUX = [0.22, 1, 0.36, 1] as const;

export function QualitySafetyPage() {
  const { content } = useRouter();

  return (
    <div className="min-h-screen bg-white text-black">
      <section className="px-3 pt-4 md:px-5">
        <div className="rounded-[24px] bg-[#F5F7FA] px-5 py-14 md:rounded-[32px] md:px-12 md:py-20">
          <div className="mx-auto max-w-[1280px]">
            <Breadcrumbs
              tone="light"
              items={[
                { label: content.nav.breadcrumbHome, href: '/' },
                { label: content.nav.qualitySafety },
              ]}
            />
            <div className="max-w-3xl">
              <h1 className="type-h1 text-black">{content.qualitySafety.line}</h1>
              <p className="type-lead mt-5 text-[#454A52]">{content.qualitySafety.lead}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_LUX }}
              className="group overflow-hidden rounded-[20px] border border-[#E3E7ED] bg-white"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1114]">
                <img
                  src={SITE_IMAGES.qualityInspection.src}
                  alt={SITE_IMAGES.qualityInspection.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-10">
                <div className="mb-6 flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-aa" aria-hidden="true" />
                  <h2 className="type-h2 text-black">{content.qualitySafety.qualityTitle}</h2>
                </div>
                <ul className="divide-y divide-[#E3E7ED] border-t border-[#E3E7ED]">
                  {content.qualitySafety.qualityItems.map((item) => (
                    <li key={item} className="py-4 text-[1rem] font-medium text-black">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_LUX }}
              className="group overflow-hidden rounded-[20px] border border-[#E3E7ED] bg-white"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1114]">
                <img
                  src={SITE_IMAGES.aboutTeam.src}
                  alt={SITE_IMAGES.aboutTeam.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-10">
                <div className="mb-6 flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-blue-aa" aria-hidden="true" />
                  <h2 className="type-h2 text-black">{content.qualitySafety.ehsTitle}</h2>
                </div>
                <ul className="divide-y divide-[#E3E7ED] border-t border-[#E3E7ED]">
                  {content.qualitySafety.ehsItems.map((item) => (
                    <li key={item} className="py-4 text-[1rem] font-medium text-black">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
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
            Built around safe, documented handover.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-relaxed text-white/70">
            Request our method statements, inspection plan template, or company profile for your
            pre-qualification review.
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
