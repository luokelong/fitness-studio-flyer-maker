import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Download,
  Dumbbell,
  Flame,
  Loader2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  FlyerCanvas,
  HERO_ARTWORK_OPTIONS,
  THEME_OPTIONS,
} from './components/FlyerCanvas';
import type {
  HeroArtworkId,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  headlineTop: string;
  headlineMain: string;
  ctaText: string;
  website: string;
  showPromo: boolean;
  promoTitle: string;
  promoSubtext: string;
  artworkId: HeroArtworkId;
  servicesHeading: string;
  servicesText: string;
  studioName: string;
  studioTagline: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  hours: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'fitness-studio-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MAX_SERVICES = 8;

const DEFAULT_SERVICES_TEXT = [
  'Yoga',
  'Zumba',
  'CrossFit',
  'Weight Loss',
  'Martial Arts',
  'Consultation',
  'Body Building',
  'Cardio Training',
].join('\n');

const DEFAULT_FORM_STATE: FlyerFormState = {
  headlineTop: 'SHAPE YOUR',
  headlineMain: 'BODY',
  ctaText: 'JOIN NOW',
  website: 'IRONPEAKFITNESS.COM',
  showPromo: true,
  promoTitle: 'FIRST WEEK FREE',
  promoSubtext: 'NO SIGN-UP FEE',
  artworkId: 'athlete',
  servicesHeading: 'OUR SERVICES',
  servicesText: DEFAULT_SERVICES_TEXT,
  studioName: 'IRON PEAK',
  studioTagline: 'FITNESS STUDIO',
  phone: '(555) 234-8910',
  addressLine1: '742 Oakridge Ave, Suite 200',
  addressLine2: 'Austin, TX 78701',
  hours: 'Mon–Sun · 5:00 AM – 10:00 PM',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_ARTWORK_IDS = new Set<HeroArtworkId>(
  HERO_ARTWORK_OPTIONS.map((option) => option.id)
);

function parseServiceLines(rawText: string): string[] {
  return rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const readString = (key: keyof FlyerFormState, maxLen: number): string =>
    typeof raw[key] === 'string'
      ? (raw[key] as string).slice(0, maxLen)
      : (defaults[key] as string);

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  const artworkId: HeroArtworkId =
    typeof raw.artworkId === 'string' &&
    VALID_ARTWORK_IDS.has(raw.artworkId as HeroArtworkId)
      ? (raw.artworkId as HeroArtworkId)
      : defaults.artworkId;

  const showPromo =
    typeof raw.showPromo === 'boolean' ? raw.showPromo : defaults.showPromo;

  return {
    headlineTop: readString('headlineTop', 24),
    headlineMain: readString('headlineMain', 18),
    ctaText: readString('ctaText', 22),
    website: readString('website', 42),
    showPromo,
    promoTitle: readString('promoTitle', 24),
    promoSubtext: readString('promoSubtext', 28),
    artworkId,
    servicesHeading: readString('servicesHeading', 28),
    servicesText: readString('servicesText', 360),
    studioName: readString('studioName', 24),
    studioTagline: readString('studioTagline', 26),
    phone: readString('phone', 28),
    addressLine1: readString('addressLine1', 44),
    addressLine2: readString('addressLine2', 44),
    hours: readString('hours', 44),
    paperSize,
    themeId,
  };
}

function toSafeFilename(studioName: string, headlineMain: string): string {
  const combined = `${studioName} ${headlineMain}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug ? `${slug}-flyer` : TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

function ArtworkIcon({ id }: { id: HeroArtworkId }) {
  if (id === 'barbell') {
    return <Dumbbell className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
  if (id === 'yoga') {
    return <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
  if (id === 'cardio') {
    return <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
  return <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );

  const {
    headlineTop,
    headlineMain,
    ctaText,
    website,
    showPromo,
    promoTitle,
    promoSubtext,
    artworkId,
    servicesHeading,
    servicesText,
    studioName,
    studioTagline,
    phone,
    addressLine1,
    addressLine2,
    hours,
    paperSize,
    themeId,
  } = formState;

  const pageCount = SHEET_PAGE_COUNT;
  const parsedServices = useMemo(
    () => parseServiceLines(servicesText),
    [servicesText]
  );

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail:
        'Restored default fitness copy, Athlete illustration, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(studioName, headlineMain);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector flyer for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (
                !isExportingRef.current ||
                activeExportRef.current?.requestId !== requestId
              ) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (
                !isExportingRef.current ||
                activeExportRef.current?.requestId !== requestId
              ) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail:
                  'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2
          className="w-4 h-4 text-slate-200 shrink-0 animate-spin"
          aria-hidden="true"
        />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Headline & Offer */}
      <section aria-labelledby="section-headline" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-headline" className="text-xs font-semibold text-slate-900">
            1. Headline &amp; Offer
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Top Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/24
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={24}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="SHAPE YOUR"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="headline-main" className="text-xs font-medium text-slate-700">
                Hero Word
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineMain.length}/18
              </span>
            </div>
            <input
              id="headline-main"
              type="text"
              value={headlineMain}
              maxLength={18}
              onChange={(e) => updateFormField('headlineMain', e.target.value)}
              placeholder="BODY"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="cta-text" className="text-xs font-medium text-slate-700">
                CTA Banner
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ctaText.length}/22
              </span>
            </div>
            <input
              id="cta-text"
              type="text"
              value={ctaText}
              maxLength={22}
              onChange={(e) => updateFormField('ctaText', e.target.value)}
              placeholder="JOIN NOW"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="studio-website" className="text-xs font-medium text-slate-700">
                Website
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {website.length}/42
              </span>
            </div>
            <input
              id="studio-website"
              type="text"
              value={website}
              maxLength={42}
              onChange={(e) => updateFormField('website', e.target.value)}
              placeholder="IRONPEAKFITNESS.COM"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Optional Promo Offer Toggle & Inputs */}
        <div className="pt-1 space-y-3">
          <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show Promo Offer Badge
            </span>
            <input
              type="checkbox"
              checked={showPromo}
              onChange={(e) => updateFormField('showPromo', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>

          {showPromo ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="promo-title" className="text-xs font-medium text-slate-700">
                    Offer Headline
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono font-tabular">
                    {promoTitle.length}/24
                  </span>
                </div>
                <input
                  id="promo-title"
                  type="text"
                  value={promoTitle}
                  maxLength={24}
                  onChange={(e) => updateFormField('promoTitle', e.target.value)}
                  placeholder="FIRST WEEK FREE"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="promo-subtext" className="text-xs font-medium text-slate-700">
                    Offer Detail
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono font-tabular">
                    {promoSubtext.length}/28
                  </span>
                </div>
                <input
                  id="promo-subtext"
                  type="text"
                  value={promoSubtext}
                  maxLength={28}
                  onChange={(e) => updateFormField('promoSubtext', e.target.value)}
                  placeholder="NO SIGN-UP FEE"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Hero Artwork & Services */}
      <section aria-labelledby="section-services" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-services" className="text-xs font-semibold text-slate-900">
            2. Hero Artwork &amp; Services
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            100% vector
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Vector hero illustration"
          className="grid grid-cols-2 gap-2"
        >
          {HERO_ARTWORK_OPTIONS.map((option) => {
            const isSelected = artworkId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('artworkId', option.id)}
                className={`p-2.5 rounded-xl border text-left transition-colors flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <ArtworkIcon id={option.id} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold leading-tight truncate">
                    {option.name}
                  </div>
                  <div
                    className={`text-[11px] leading-tight mt-0.5 truncate ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {option.caption}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="services-heading" className="text-xs font-medium text-slate-700">
              Services Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {servicesHeading.length}/28
            </span>
          </div>
          <input
            id="services-heading"
            type="text"
            value={servicesHeading}
            maxLength={28}
            onChange={(e) => updateFormField('servicesHeading', e.target.value)}
            placeholder="OUR SERVICES"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="services-list" className="text-xs font-medium text-slate-700">
              Services List (one per line)
            </label>
            <span
              className={`text-[11px] font-mono font-tabular ${
                parsedServices.length > MAX_SERVICES ? 'text-amber-600' : 'text-slate-400'
              }`}
            >
              {Math.min(parsedServices.length, MAX_SERVICES)}/{MAX_SERVICES} shown
            </span>
          </div>
          <textarea
            id="services-list"
            rows={5}
            value={servicesText}
            maxLength={360}
            onChange={(e) => updateFormField('servicesText', e.target.value)}
            placeholder={'Yoga\nZumba\nCrossFit\nWeight Loss'}
            className={`${INPUT_CLASS} resize-y leading-relaxed`}
          />
          {parsedServices.length > MAX_SERVICES ? (
            <p className="text-[11px] text-amber-700 leading-snug">
              Showing the first {MAX_SERVICES} lines to keep your flyer balanced and legible.
            </p>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Studio Info & Hours */}
      <section aria-labelledby="section-studio" className="space-y-3.5">
        <h2 id="section-studio" className="text-xs font-semibold text-slate-900">
          3. Studio Info &amp; Hours
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="studio-name" className="text-xs font-medium text-slate-700">
                Studio Name
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {studioName.length}/24
              </span>
            </div>
            <input
              id="studio-name"
              type="text"
              value={studioName}
              maxLength={24}
              onChange={(e) => updateFormField('studioName', e.target.value)}
              placeholder="IRON PEAK"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="studio-tagline" className="text-xs font-medium text-slate-700">
                Studio Subtitle
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {studioTagline.length}/26
              </span>
            </div>
            <input
              id="studio-tagline"
              type="text"
              value={studioTagline}
              maxLength={26}
              onChange={(e) => updateFormField('studioTagline', e.target.value)}
              placeholder="FITNESS STUDIO"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="studio-phone" className="text-xs font-medium text-slate-700">
              Phone Number
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {phone.length}/28
            </span>
          </div>
          <input
            id="studio-phone"
            type="text"
            value={phone}
            maxLength={28}
            onChange={(e) => updateFormField('phone', e.target.value)}
            placeholder="(555) 234-8910"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="studio-address-1" className="text-xs font-medium text-slate-700">
              Street Address
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressLine1.length}/44
            </span>
          </div>
          <input
            id="studio-address-1"
            type="text"
            value={addressLine1}
            maxLength={44}
            onChange={(e) => updateFormField('addressLine1', e.target.value)}
            placeholder="742 Oakridge Ave, Suite 200"
            className={INPUT_CLASS}
          />
          <input
            id="studio-address-2"
            aria-label="City, state, and postal code"
            type="text"
            value={addressLine2}
            maxLength={44}
            onChange={(e) => updateFormField('addressLine2', e.target.value)}
            placeholder="Austin, TX 78701"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="studio-hours" className="text-xs font-medium text-slate-700">
              Operating Hours (optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {hours.length}/44
            </span>
          </div>
          <input
            id="studio-hours"
            type="text"
            value={hours}
            maxLength={44}
            onChange={(e) => updateFormField('hours', e.target.value)}
            placeholder="Mon–Sun · 5:00 AM – 10:00 PM"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–80 lb (120–216 gsm) matte brochure paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so poster
          proportions, margins, and bold headlines stay sharp.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. 36 pt Safe Text Margins
          </strong>
          All studio copy, services, and contact lines stay inside a 0.5 in (12.7 mm) safe zone
          to prevent edge clipping on any printer.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Home or Print-Shop Ready
          </strong>
          Use Ink Saver for quick black-and-white counter handouts, or export dark full-bleed
          Pro themes on satin stock for wall posters.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Fitness Studio Flyer Maker"
      toolSubtitle="Customize headlines, services, offers, artwork & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <FlyerCanvas
          headlineTop={headlineTop}
          headlineMain={headlineMain}
          ctaText={ctaText}
          website={website}
          showPromo={showPromo}
          promoTitle={promoTitle}
          promoSubtext={promoSubtext}
          artworkId={artworkId}
          servicesHeading={servicesHeading}
          services={parsedServices}
          studioName={studioName}
          studioTagline={studioTagline}
          phone={phone}
          addressLine1={addressLine1}
          addressLine2={addressLine2}
          hours={hours}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
