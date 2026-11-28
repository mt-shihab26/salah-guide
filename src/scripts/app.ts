type TLayerKey = "ar" | "bnPron" | "enPron" | "bnMean" | "enMean";
type TTheme = "system" | "light" | "dark";

interface TSettings {
    layers: Record<TLayerKey, boolean>;
    labels: boolean;
    instructions: boolean;
    ar: number;
    tx: number;
    theme: TTheme;
}

const SETTINGS_KEY = "salah:settings";
const CHECK_KEY = "salah:checklist";
const LAYER_KEYS: TLayerKey[] = ["ar", "bnPron", "enPron", "bnMean", "enMean"];

const defaults = (): TSettings => ({
    layers: { ar: true, bnPron: true, enPron: true, bnMean: true, enMean: true },
    labels: true,
    instructions: true,
    ar: 100,
    tx: 100,
    theme: "system",
});

const PRESETS: Record<string, Record<TLayerKey, boolean>> = {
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
const stored = load<TSettings>(SETTINGS_KEY, defaults());
let settings: TSettings = { ...stored, layers: { ...defaults().layers, ...stored.layers } };

const dialog = document.getElementById("settings") as HTMLDialogElement;
const layerInputs = [...dialog.querySelectorAll<HTMLInputElement>("[data-layer]")];
const optInputs = [...dialog.querySelectorAll<HTMLInputElement>("[data-opt]")];
const arRange = dialog.querySelector<HTMLInputElement>("#ar-size")!;
const txRange = dialog.querySelector<HTMLInputElement>("#tx-size")!;
const arOut = dialog.querySelector<HTMLOutputElement>("#ar-size-out")!;
const txOut = dialog.querySelector<HTMLOutputElement>("#tx-size-out")!;
const themeInputs = [...dialog.querySelectorAll<HTMLInputElement>('input[name="theme"]')];
const hint = dialog.querySelector<HTMLElement>("#layer-hint")!;
const presetBtns = [...dialog.querySelectorAll<HTMLButtonElement>("[data-preset]")];

function apply() {
    const hide: string[] = LAYER_KEYS.filter(k => !settings.layers[k]);
    if (!settings.labels) hide.push("labels");
    if (!settings.instructions) hide.push("instructions");
    root.setAttribute("data-hide", hide.join(" "));
    if (settings.theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", settings.theme);
    root.style.setProperty("--ar-scale", String(settings.ar / 100));
    root.style.setProperty("--tx-scale", String(settings.tx / 100));
    save(SETTINGS_KEY, settings);
    syncControls();
}

function syncControls() {
    const onCount = LAYER_KEYS.filter(k => settings.layers[k]).length;
    for (const input of layerInputs) {
        const k = input.dataset.layer as TLayerKey;
        input.checked = settings.layers[k];
        // Keep at least one layer visible so recitations never go blank.
        const lastOne = onCount === 1 && input.checked;
        input.disabled = lastOne;
        input.setAttribute("aria-describedby", lastOne ? "layer-hint" : "");
    }
    hint.textContent = onCount === 1 ? "At least one layer must stay visible." : "";
    for (const input of optInputs) {
        input.checked = settings[input.dataset.opt as "labels" | "instructions"];
    }
    arRange.value = String(settings.ar);
    txRange.value = String(settings.tx);
    arOut.value = `${settings.ar}%`;
    txOut.value = `${settings.tx}%`;
    for (const t of themeInputs) t.checked = t.value === settings.theme;
    for (const btn of presetBtns) {
        const p = PRESETS[btn.dataset.preset!];
        const active = LAYER_KEYS.every(k => p[k] === settings.layers[k]);
        btn.setAttribute("aria-pressed", String(active));
    }
}

layerInputs.forEach(input =>
    input.addEventListener("change", () => {
        settings.layers[input.dataset.layer as TLayerKey] = input.checked;
        apply();
    }),
);
optInputs.forEach(input =>
    input.addEventListener("change", () => {
        settings[input.dataset.opt as "labels" | "instructions"] = input.checked;
        apply();
    }),
);
arRange.addEventListener("input", () => {
    settings.ar = Number(arRange.value);
    apply();
});
txRange.addEventListener("input", () => {
    settings.tx = Number(txRange.value);
    apply();
});
themeInputs.forEach(t =>
    t.addEventListener("change", () => {
        settings.theme = t.value as TTheme;
        apply();
    }),
);
presetBtns.forEach(btn =>
    btn.addEventListener("click", () => {
        settings.layers = { ...PRESETS[btn.dataset.preset!] };
        apply();
    }),
);
dialog.querySelector("#settings-reset")!.addEventListener("click", () => {
    settings = defaults();
    apply();
});

let opener: HTMLElement | null = null;
document.querySelectorAll<HTMLElement>("[data-open-settings]").forEach(btn =>
    btn.addEventListener("click", () => {
        opener = btn;
        dialog.showModal();
    }),
);
// Close when tapping the backdrop
dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => opener?.focus());

apply();

/* ---------------- Checklist (list + a checkmark on each card) ---------------- */
const checks = [...document.querySelectorAll<HTMLInputElement>("[data-check]")];
const checkIds = [...new Set(checks.map(c => c.dataset.check!))];
let done = new Set<string>(load<{ ids: string[] }>(CHECK_KEY, { ids: [] }).ids);

const doneEls = document.querySelectorAll<HTMLElement>("[data-done]");
const bar = document.querySelector<HTMLElement>(".bar");
const barFill = document.querySelector<HTMLElement>(".bar-fill");
const ring = document.querySelector<HTMLElement>(".ring");
const doneMsg = document.querySelector<HTMLElement>(".done-msg");

function renderChecks() {
    const count = checkIds.filter(id => done.has(id)).length;
    const pct = checkIds.length ? count / checkIds.length : 0;
    checks.forEach(c => {
        c.checked = done.has(c.dataset.check!);
        c.closest(".step")?.classList.toggle("is-done", c.checked);
    });
    doneEls.forEach(el => (el.textContent = String(count)));
    bar?.setAttribute("aria-valuenow", String(count));
    barFill?.style.setProperty("--p", String(pct));
    ring?.style.setProperty("--p", String(pct));
    if (doneMsg) doneMsg.hidden = count !== checkIds.length;
    save(CHECK_KEY, { ids: [...done] });
}
checks.forEach(c =>
    c.addEventListener("change", () => {
        if (c.checked) done.add(c.dataset.check!);
        else done.delete(c.dataset.check!);
        renderChecks();
    }),
);
document.getElementById("checklist-reset")?.addEventListener("click", () => {
    if (done.size === 0) return;
    if (confirm("Reset your memorization checklist?")) {
        done = new Set();
        renderChecks();
    }
});
renderChecks();

/* ---------------- Steps sidebar (drawer on mobile) ---------------- */
const toc = document.getElementById("toc")!;
const tocList = toc.querySelector<HTMLElement>(".toc-list")!;
const backdrop = document.querySelector<HTMLElement>("[data-toc-backdrop]")!;
const menuBtn = document.querySelector<HTMLButtonElement>("[data-open-toc]")!;
const closeBtn = toc.querySelector<HTMLButtonElement>("[data-close-toc]")!;
const desktop = matchMedia("(min-width: 1024px)");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

function openToc() {
    toc.setAttribute("data-open", "");
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.setAttribute("data-open", ""));
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    const current = toc.querySelector<HTMLElement>("a[aria-current]");
    current?.scrollIntoView({ block: "center" });
    closeBtn.focus();
}
function closeToc(returnFocus = true) {
    if (!toc.hasAttribute("data-open")) return;
    toc.removeAttribute("data-open");
    backdrop.removeAttribute("data-open");
    backdrop.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (returnFocus) menuBtn.focus();
}
menuBtn.addEventListener("click", openToc);
closeBtn.addEventListener("click", () => closeToc());
backdrop.addEventListener("click", () => closeToc());
toc.addEventListener("click", e => {
    if ((e.target as HTMLElement).closest("a")) closeToc(false);
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeToc();
});
desktop.addEventListener("change", () => closeToc(false));

/* ---------------- Sidebar: highlight the current step ---------------- */
const tocLinks = new Map<string, HTMLAnchorElement>();
toc.querySelectorAll<HTMLAnchorElement>("[data-toc]").forEach(a => tocLinks.set(a.dataset.toc!, a));

function setActive(id: string) {
    tocLinks.forEach((a, key) => {
        if (key === id) a.setAttribute("aria-current", "step");
        else a.removeAttribute("aria-current");
    });
    const link = tocLinks.get(id);
    if (link) {
        const top = link.offsetTop - tocList.clientHeight / 2 + link.offsetHeight / 2;
        tocList.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
}

const targets = [...tocLinks.keys()].map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
const visible = new Set<string>();
const io = new IntersectionObserver(
    entries => {
        for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target.id);
            else visible.delete(e.target.id);
        }
        const first = targets.find(t => visible.has(t.id));
        if (first) setActive(first.id);
    },
    { rootMargin: "-35% 0px -55% 0px" },
);
targets.forEach(t => io.observe(t));

/* ---------------- In-page links ---------------- */
// Open a collapsed Surah when linked to, and move keyboard focus to the target
function reveal(el: HTMLElement) {
    if (el instanceof HTMLDetailsElement) el.open = true;
}
document.addEventListener("click", e => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href")!.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    reveal(el);
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    requestAnimationFrame(() => el.focus({ preventScroll: true }));
});
if (location.hash) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) reveal(el);
}
