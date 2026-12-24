import { Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { ServiceId } from '../content';
import { useRouter } from '../lib/router';
import { formatScopeSummary, saveScopeDraft, type ScopePreset } from '../lib/scopeStore';

const SCOPE_OPTIONS: Record<ServiceId, { label: string; color: string; items: string[] }> = {
  connect: {
    label: 'Connect',
    color: 'text-blue-aa',
    items: [
      'Outside plant fiber & ducts',
      'Inside plant MDF / IDF / ODF',
      'Structured copper & fiber cabling',
      'Fiber splicing, testing & certification',
    ],
  },
  compute: {
    label: 'Compute',
    color: 'text-indigo-aa',
    items: [
      'White space fit-out & containment',
      'High-density fiber & inter-rack cabling',
      'Rack & stack + PDU mounting',
      'High-density / AI readiness support',
    ],
  },
  secure: {
    label: 'Secure',
    color: 'text-violet-aa',
    items: [
      'IP CCTV & video management',
      'Access control, readers & gates',
      'Perimeter detection & barriers',
      'Intrusion sensors & command room',
    ],
  },
};

const TIMELINE_OPTIONS = [
  'Immediate (within 30 days)',
  '1–3 months',
  '3–6 months',
  'Tender / planning stage',
];

interface ScopeBuilderProps {
  defaultService?: ServiceId;
  onApply?: (draft: ScopePreset, formattedSummary: string) => void;
  navigateOnApply?: boolean;
  tone?: 'light' | 'dark';
}

export function ScopeBuilder({
  defaultService,
  onApply,
  navigateOnApply = true,
  tone = 'light',
}: ScopeBuilderProps) {
  const { navigate } = useRouter();
  const isDark = tone === 'dark';

  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(
    defaultService ? [defaultService] : ['connect'],
  );
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [city, setCity] = useState('Al-Khobar');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((s) => s !== id);
      }
      return [...prev, id];
    });
  };

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  const handleApply = () => {
    const draft: ScopePreset = {
      services: selectedServices,
      items: selectedItems,
      city,
      timeline,
    };
    const summary = formatScopeSummary(draft);
    saveScopeDraft(draft);
    if (onApply) {
      onApply(draft, summary);
    }
    if (navigateOnApply) {
      const qs = selectedServices[0] ? `?service=${selectedServices[0]}` : '';
      navigate(`/contact${qs}`);
    }
  };

  const cardSurface = isDark
    ? 'border-rule-dark bg-void-elevated text-chalk'
    : 'border-cloud bg-white text-ink';

  const inputClass = isDark
    ? 'min-h-[46px] w-full rounded-[12px] border border-rule-dark-strong bg-void px-3.5 text-[0.9375rem] text-white placeholder:text-slate-light/60 focus:border-sky focus:outline-none'
    : 'min-h-[46px] w-full rounded-[12px] border border-cloud bg-paper px-3.5 text-[0.9375rem] text-ink placeholder:text-slate-subtle focus:border-blue-aa focus:bg-white focus:outline-none';

  return (
    <div className={`rounded-[20px] border p-6 sm:p-8 ${cardSurface}`}>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-current/10 pb-5">
        <div>
          <p className={`mb-1 text-[0.875rem] font-medium ${isDark ? 'text-sky' : 'text-blue-aa'}`}>
            Scope builder
          </p>
          <h3 className={`type-h3 ${isDark ? 'text-white' : 'text-ink'}`}>
            Pre-fill your project inquiry
          </h3>
        </div>
        <span className={`text-[0.875rem] ${isDark ? 'text-slate-light' : 'text-slate-subtle'}`}>
          {selectedItems.length} item{selectedItems.length === 1 ? '' : 's'} selected
        </span>
      </div>

      {/* Capability selector */}
      <div className="mb-6">
        <p className={`mb-2.5 text-[0.875rem] font-medium ${isDark ? 'text-chalk' : 'text-ink'}`}>
          Capabilities
        </p>
        <div className="flex flex-wrap gap-2">
          {(['connect', 'compute', 'secure'] as ServiceId[]).map((srv) => {
            const active = selectedServices.includes(srv);
            return (
              <button
                key={srv}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(srv)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border px-4 text-[0.875rem] font-semibold transition-colors ${
                  active
                    ? 'border-transparent bg-signal-gradient text-white shadow-[0_8px_20px_-10px_rgba(139,81,252,0.55)]'
                    : isDark
                      ? 'border-rule-dark-strong text-slate-light hover:text-white'
                      : 'border-cloud bg-paper text-ink hover:border-[#375FE0] hover:bg-white'
                }`}
              >
                {active ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                <span>{SCOPE_OPTIONS[srv].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Work items checklist */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {selectedServices.map((srv) => (
          <div
            key={srv}
            className={`rounded-[16px] border p-4 ${
              isDark ? 'border-rule-dark bg-void/70' : 'border-cloud bg-paper'
            }`}
          >
            <p className={`text-[0.875rem] font-bold mb-3 ${isDark ? 'text-ice' : SCOPE_OPTIONS[srv].color}`}>
              {SCOPE_OPTIONS[srv].label}
            </p>
            <div className="flex flex-col gap-1">
              {SCOPE_OPTIONS[srv].items.map((item) => {
                const checked = selectedItems.includes(item);
                return (
                  <label
                    key={item}
                    className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-[8px] px-2 transition-colors ${
                      isDark ? 'hover:bg-white/5' : 'hover:bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item)}
                      className="h-4 w-4 rounded accent-[#375FE0]"
                    />
                    <span className={`text-[0.9rem] leading-snug ${isDark ? 'text-chalk' : 'text-ink'}`}>
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* City & Timeline */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`scope-city-${defaultService ?? 'all'}`}
            className={`mb-1.5 block text-[0.875rem] font-medium ${isDark ? 'text-chalk' : 'text-ink'}`}
          >
            Site city
          </label>
          <input
            id={`scope-city-${defaultService ?? 'all'}`}
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Al-Khobar, Riyadh, Dammam"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={`scope-timeline-${defaultService ?? 'all'}`}
            className={`mb-1.5 block text-[0.875rem] font-medium ${isDark ? 'text-chalk' : 'text-ink'}`}
          >
            Target timeline
          </label>
          <select
            id={`scope-timeline-${defaultService ?? 'all'}`}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={inputClass}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="text-ink bg-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={handleApply}
        className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-6 text-[0.9375rem] font-bold text-white shadow-[0_12px_26px_-12px_rgba(139,81,252,0.65)] transition-[transform,box-shadow] duration-200 hover:shadow-[0_16px_30px_-12px_rgba(139,81,252,0.78)] active:scale-[0.99]"
      >
        <span>{navigateOnApply ? 'Continue with this scope' : 'Apply scope to form'}</span>
        <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
      </button>
    </div>
  );
}
