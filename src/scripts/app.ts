type LayerKey = 'ar' | 'bnPron' | 'enPron' | 'bnMean' | 'enMean';
type Theme = 'system' | 'light' | 'dark';

interface Settings {
  layers: Record<LayerKey, boolean>;
  labels: boolean;
  instructions: boolean;
  ar: number;
  tx: number;
  theme: Theme;
}

const SETTINGS_KEY = 'salah:settings';
const CHECK_KEY = 'salah:checklist';
const LAYER_KEYS: LayerKey[] = ['ar', 'bnPron', 'enPron', 'bnMean', 'enMean'];

const defaults = (): Settings => ({
  layers: { ar: true, bnPron: true, enPron: true, bnMean: true, enMean: true },
  labels: true,
  instructions: true,
  ar: 100,
  tx: 100,
  theme: 'system',
});

const PRESETS: Record<string, Record<LayerKey, boolean>> = {
  all: { ar: true, bnPron: true, enPron: true, bnMean: true, enMean: true },
  ar: { ar: true, bnPron: false, enPron: false, bnMean: false, enMean: false },
  bn: { ar: true, bnPron: true, enPron: false, bnMean: true, enMean: false },
  en: { ar: true, bnPron: false, enPron: true, bnMean: false, enMean: true },
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode) — settings still apply for this visit */
  }
}

/* ---------------- Settings ---------------- */
const root = document.documentElement;
const stored = load<Settings>(SETTINGS_KEY, defaults());
let settings: Settings = { ...stored, layers: { ...defaults().layers, ...stored.layers } };

const dialog = document.getElementById('settings') as HTMLDialogElement;
const layerInputs = [...dialog.querySelectorAll<HTMLInputElement>('[data-layer]')];
const optInputs = [...dialog.querySelectorAll<HTMLInputElement>('[data-opt]')];
const arRange = dialog.querySelector<HTMLInputElement>('#ar-size')!;
const txRange = dialog.querySelector<HTMLInputElement>('#tx-size')!;
const arOut = dialog.querySelector<HTMLOutputElement>('#ar-size-out')!;
const txOut = dialog.querySelector<HTMLOutputElement>('#tx-size-out')!;
const themeInputs = [...dialog.querySelectorAll<HTMLInputElement>('input[name="theme"]')];
const hint = dialog.querySelector<HTMLElement>('#layer-hint')!;
const presetBtns = [...dialog.querySelectorAll<HTMLButtonElement>('[data-preset]')];

function apply() {
  const hide: string[] = LAYER_KEYS.filter((k) => !settings.layers[k]);
  if (!settings.labels) hide.push('labels');
  if (!settings.instructions) hide.push('instructions');
  root.setAttribute('data-hide', hide.join(' '));
  if (settings.theme === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', settings.theme);
  root.style.setProperty('--ar-scale', String(settings.ar / 100));
  root.style.setProperty('--tx-scale', String(settings.tx / 100));
  save(SETTINGS_KEY, settings);
  syncControls();
}

function syncControls() {
  const onCount = LAYER_KEYS.filter((k) => settings.layers[k]).length;
  for (const input of layerInputs) {
    const k = input.dataset.layer as LayerKey;
    input.checked = settings.layers[k];
    // Keep at least one layer visible so recitations never go blank.
    const lastOne = onCount === 1 && input.checked;
    input.disabled = lastOne;
    input.setAttribute('aria-describedby', lastOne ? 'layer-hint' : '');
  }
  hint.textContent = onCount === 1 ? 'At least one layer must stay visible.' : '';
  for (const input of optInputs) {
    input.checked = settings[input.dataset.opt as 'labels' | 'instructions'];
  }
  arRange.value = String(settings.ar);
  txRange.value = String(settings.tx);
  arOut.value = `${settings.ar}%`;
  txOut.value = `${settings.tx}%`;
  for (const t of themeInputs) t.checked = t.value === settings.theme;
  for (const btn of presetBtns) {
    const p = PRESETS[btn.dataset.preset!];
    const active = LAYER_KEYS.every((k) => p[k] === settings.layers[k]);
    btn.setAttribute('aria-pressed', String(active));
  }
}

layerInputs.forEach((input) =>
  input.addEventListener('change', () => {
    settings.layers[input.dataset.layer as LayerKey] = input.checked;
    apply();
  }),
);
optInputs.forEach((input) =>
  input.addEventListener('change', () => {
    settings[input.dataset.opt as 'labels' | 'instructions'] = input.checked;
    apply();
  }),
);
arRange.addEventListener('input', () => {
  settings.ar = Number(arRange.value);
  apply();
});
txRange.addEventListener('input', () => {
  settings.tx = Number(txRange.value);
  apply();
});
themeInputs.forEach((t) =>
  t.addEventListener('change', () => {
    settings.theme = t.value as Theme;
    apply();
  }),
);
presetBtns.forEach((btn) =>
  btn.addEventListener('click', () => {
    settings.layers = { ...PRESETS[btn.dataset.preset!] };
    apply();
  }),
);
dialog.querySelector('#settings-reset')!.addEventListener('click', () => {
  settings = defaults();
  apply();
});

let opener: HTMLElement | null = null;
document.querySelectorAll<HTMLElement>('[data-open-settings]').forEach((btn) =>
  btn.addEventListener('click', () => {
    opener = btn;
    dialog.showModal();
  }),
);
// Close when tapping the backdrop
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus());

apply();

/* ---------------- Checklist ---------------- */
const checks = [...document.querySelectorAll<HTMLInputElement>('[data-check]')];
let done = new Set<string>(load<{ ids: string[] }>(CHECK_KEY, { ids: [] }).ids);

const doneEls = document.querySelectorAll<HTMLElement>('[data-done]');
const bar = document.querySelector<HTMLElement>('.bar');
const barFill = document.querySelector<HTMLElement>('.bar-fill');
const ring = document.querySelector<HTMLElement>('.ring');
const doneMsg = document.querySelector<HTMLElement>('.done-msg');

function renderChecks() {
  const count = checks.filter((c) => done.has(c.dataset.check!)).length;
  const pct = checks.length ? count / checks.length : 0;
  checks.forEach((c) => (c.checked = done.has(c.dataset.check!)));
  doneEls.forEach((el) => (el.textContent = String(count)));
  bar?.setAttribute('aria-valuenow', String(count));
  barFill?.style.setProperty('--p', String(pct));
  ring?.style.setProperty('--p', String(pct));
  if (doneMsg) doneMsg.hidden = count !== checks.length;
  save(CHECK_KEY, { ids: [...done] });
}
checks.forEach((c) =>
  c.addEventListener('change', () => {
    if (c.checked) done.add(c.dataset.check!);
    else done.delete(c.dataset.check!);
    renderChecks();
  }),
);
document.getElementById('checklist-reset')?.addEventListener('click', () => {
  if (done.size === 0) return;
  if (confirm('Reset your memorization checklist?')) {
    done = new Set();
    renderChecks();
  }
});
renderChecks();

/* ---------------- Table of contents: active step ---------------- */
const tocLinks = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('[data-toc]').forEach((a) => tocLinks.set(a.dataset.toc!, a));
const tocList = document.querySelector<HTMLElement>('.toc-list');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setActive(id: string) {
  tocLinks.forEach((a, key) => {
    if (key === id) a.setAttribute('aria-current', 'step');
    else a.removeAttribute('aria-current');
  });
  const link = tocLinks.get(id);
  if (link && tocList) {
    // Scroll only the nav itself (horizontal chips on mobile, vertical list on desktop)
    const horizontal = tocList.scrollWidth > tocList.clientWidth + 1;
    const behavior: ScrollBehavior = reduceMotion.matches ? 'auto' : 'smooth';
    if (horizontal) {
      const left = link.offsetLeft - tocList.clientWidth / 2 + link.offsetWidth / 2;
      tocList.scrollTo({ left, behavior });
    } else {
      const top = link.offsetTop - tocList.clientHeight / 2 + link.offsetHeight / 2;
      tocList.scrollTo({ top, behavior });
    }
  }
}

const targets = [...tocLinks.keys()]
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => !!el);
const visible = new Map<string, number>();
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
      else visible.delete(e.target.id);
    }
    if (visible.size) {
      // Pick the topmost visible section in document order
      const first = targets.find((t) => visible.has(t.id));
      if (first) setActive(first.id);
    }
  },
  { rootMargin: '-35% 0px -55% 0px' },
);
targets.forEach((t) => io.observe(t));

// Move keyboard focus to the target when jumping via in-page links
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href')!.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => el.focus({ preventScroll: true }));
});
