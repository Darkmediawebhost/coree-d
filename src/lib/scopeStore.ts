import type { ServiceId } from '../content';

export interface ScopePreset {
  services: ServiceId[];
  items: string[];
  city: string;
  timeline: string;
}

const STORAGE_KEY = 'cored_scope_draft_v1';

export function saveScopeDraft(draft: ScopePreset) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota / privacy failures cleanly
  }
}

export function loadScopeDraft(): ScopePreset | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ScopePreset>;
    return {
      services: Array.isArray(parsed.services) ? parsed.services : [],
      items: Array.isArray(parsed.items) ? parsed.items : [],
      city: typeof parsed.city === 'string' ? parsed.city : '',
      timeline: typeof parsed.timeline === 'string' ? parsed.timeline : '',
    };
  } catch {
    return null;
  }
}

export function clearScopeDraft() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function formatScopeSummary(draft: ScopePreset): string {
  const lines: string[] = [];
  if (draft.services.length > 0) {
    lines.push(`Capabilities: ${draft.services.map((s) => s.toUpperCase()).join(', ')}`);
  }
  if (draft.items.length > 0) {
    lines.push(`Selected work items: ${draft.items.join('; ')}`);
  }
  if (draft.city.trim()) {
    lines.push(`Site city: ${draft.city.trim()}`);
  }
  if (draft.timeline.trim()) {
    lines.push(`Target timeline: ${draft.timeline.trim()}`);
  }
  return lines.join('\n');
}
