import type {
  HeroArtworkId,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink black & white poster layout for home printers',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#CBD5E1]'],
  },
  {
    id: 'charcoal-gold',
    name: 'Charcoal Gold',
    description: 'Bold matte charcoal canvas with vivid golden-yellow accents',
    isPro: true,
    swatchClasses: ['bg-[#1E1F22]', 'bg-[#FACC15]', 'bg-[#FFFFFF]'],
  },
  {
    id: 'crimson-pulse',
    name: 'Crimson Pulse',
    description: 'High-contrast obsidian dark layout with electric crimson energy',
    isPro: true,
    swatchClasses: ['bg-[#17171A]', 'bg-[#E11D48]', 'bg-[#FFFFFF]'],
  },
  {
    id: 'studio-mint',
    name: 'Studio Mint',
    description: 'Bright alabaster canvas with deep forest & fresh mint accents',
    isPro: true,
    swatchClasses: ['bg-[#F8FAFC]', 'bg-[#10B981]', 'bg-[#0F2922]'],
  },
];

export interface HeroArtworkOption {
  id: HeroArtworkId;
  name: string;
  caption: string;
}

export const HERO_ARTWORK_OPTIONS: HeroArtworkOption[] = [
  { id: 'athlete', name: 'Athlete', caption: 'Strength trainer silhouette' },
  { id: 'barbell', name: 'Barbell', caption: 'Weights & kettlebell' },
  { id: 'yoga', name: 'Yoga', caption: 'Mindful balance pose' },
  { id: 'cardio', name: 'Cardio', caption: 'Dynamic sprinter stride' },
];

interface FlyerVectorPalette {
  isDark: boolean;
  pageFill: string;
  leftRailFill: string;
  leftRailWidth: number;
  leftRailInset: boolean;
  accentPrimary: string;
  accentText: string;
  headlineMainFill: string;
  ctaFill: string;
  ctaStroke: string | null;
  ctaTextFill: string;
  bodyTextFill: string;
  mutedTextFill: string;
  ruleFill: string;
  circleOuterFill: string;
  circleMidFill: string;
  circleCoreFill: string;
  circleStroke: string | null;
  badgeFill: string;
  badgeRingStroke: string;
  badgeTitleFill: string;
  badgeSubFill: string;
  figurePrimaryFill: string;
  figureMidFill: string;
  figureHighlightFill: string;
  figureAccentFill: string;
  figureOutlineStroke: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    isDark: false,
    pageFill: '#FFFFFF',
    leftRailFill: '#111111',
    leftRailWidth: 4,
    leftRailInset: true,
    accentPrimary: '#111111',
    accentText: '#111111',
    headlineMainFill: '#111111',
    ctaFill: '#111111',
    ctaStroke: '#111111',
    ctaTextFill: '#FFFFFF',
    bodyTextFill: '#1E293B',
    mutedTextFill: '#475569',
    ruleFill: '#111111',
    circleOuterFill: '#F8FAFC',
    circleMidFill: '#F1F5F9',
    circleCoreFill: '#FFFFFF',
    circleStroke: '#94A3B8',
    badgeFill: '#FFFFFF',
    badgeRingStroke: '#111111',
    badgeTitleFill: '#111111',
    badgeSubFill: '#475569',
    figurePrimaryFill: '#1E293B',
    figureMidFill: '#475569',
    figureHighlightFill: '#CBD5E1',
    figureAccentFill: '#0F172A',
    figureOutlineStroke: '#111111',
  },
  'charcoal-gold': {
    isDark: true,
    pageFill: '#1E1F22',
    leftRailFill: '#FACC15',
    leftRailWidth: 16,
    leftRailInset: false,
    accentPrimary: '#FACC15',
    accentText: '#FACC15',
    headlineMainFill: '#FFFFFF',
    ctaFill: '#FACC15',
    ctaStroke: null,
    ctaTextFill: '#18181B',
    bodyTextFill: '#F8FAFC',
    mutedTextFill: '#CBD5E1',
    ruleFill: '#FFFFFF',
    circleOuterFill: '#EAB308',
    circleMidFill: '#FACC15',
    circleCoreFill: '#FEF08A',
    circleStroke: null,
    badgeFill: '#18181B',
    badgeRingStroke: '#FACC15',
    badgeTitleFill: '#FACC15',
    badgeSubFill: '#F8FAFC',
    figurePrimaryFill: '#18181B',
    figureMidFill: '#3F3F46',
    figureHighlightFill: '#A1A1AA',
    figureAccentFill: '#FFFFFF',
    figureOutlineStroke: '#18181B',
  },
  'crimson-pulse': {
    isDark: true,
    pageFill: '#17171A',
    leftRailFill: '#E11D48',
    leftRailWidth: 16,
    leftRailInset: false,
    accentPrimary: '#E11D48',
    accentText: '#FB7185',
    headlineMainFill: '#FFFFFF',
    ctaFill: '#E11D48',
    ctaStroke: null,
    ctaTextFill: '#FFFFFF',
    bodyTextFill: '#F8FAFC',
    mutedTextFill: '#CBD5E1',
    ruleFill: '#FFFFFF',
    circleOuterFill: '#BE123C',
    circleMidFill: '#E11D48',
    circleCoreFill: '#FB7185',
    circleStroke: null,
    badgeFill: '#111113',
    badgeRingStroke: '#FB7185',
    badgeTitleFill: '#FFFFFF',
    badgeSubFill: '#FDA4AF',
    figurePrimaryFill: '#111113',
    figureMidFill: '#334155',
    figureHighlightFill: '#CBD5E1',
    figureAccentFill: '#FFFFFF',
    figureOutlineStroke: '#111113',
  },
  'studio-mint': {
    isDark: false,
    pageFill: '#F8FAFC',
    leftRailFill: '#10B981',
    leftRailWidth: 16,
    leftRailInset: false,
    accentPrimary: '#10B981',
    accentText: '#047857',
    headlineMainFill: '#0F2922',
    ctaFill: '#0F2922',
    ctaStroke: null,
    ctaTextFill: '#FFFFFF',
    bodyTextFill: '#1E293B',
    mutedTextFill: '#475569',
    ruleFill: '#10B981',
    circleOuterFill: '#A7F3D0',
    circleMidFill: '#6EE7B7',
    circleCoreFill: '#D1FAE5',
    circleStroke: null,
    badgeFill: '#0F2922',
    badgeRingStroke: '#34D399',
    badgeTitleFill: '#FFFFFF',
    badgeSubFill: '#A7F3D0',
    figurePrimaryFill: '#0F2922',
    figureMidFill: '#115E59',
    figureHighlightFill: '#5EEAD4',
    figureAccentFill: '#FFFFFF',
    figureOutlineStroke: '#0F2922',
  },
};

const SANS_FONT = '"Helvetica", Arial, sans-serif';

export interface FlyerCanvasProps {
  headlineTop: string;
  headlineMain: string;
  ctaText: string;
  website: string;
  showPromo: boolean;
  promoTitle: string;
  promoSubtext: string;
  artworkId: HeroArtworkId;
  servicesHeading: string;
  services: string[];
  studioName: string;
  studioTagline: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  hours: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function getMainHeadlineFontSize(text: string): number {
  const len = text.length;
  if (len <= 4) return 86;
  if (len <= 6) return 72;
  if (len <= 8) return 58;
  if (len <= 11) return 46;
  if (len <= 14) return 38;
  return 31;
}

function getTopHeadlineFontSize(text: string): number {
  const len = text.length;
  if (len <= 13) return 26;
  if (len <= 18) return 22;
  return 18.5;
}

function getStudioNameFontSize(text: string): number {
  const len = text.length;
  if (len <= 10) return 29;
  if (len <= 14) return 24;
  if (len <= 19) return 20;
  return 17;
}

function splitBadgeLines(text: string, maxPerLine = 11): string[] {
  const cleaned = text.trim().toUpperCase();
  if (!cleaned) return [];
  if (cleaned.length <= maxPerLine) return [cleaned];

  const words = cleaned.split(/\s+/);
  if (words.length === 1) {
    return [cleaned.slice(0, maxPerLine), cleaned.slice(maxPerLine, maxPerLine * 2)];
  }

  let line1 = '';
  let line2 = '';
  for (const word of words) {
    if (!line1) {
      line1 = word;
    } else if ((`${line1} ${word}`).length <= maxPerLine && !line2) {
      line1 = `${line1} ${word}`;
    } else {
      line2 = line2 ? `${line2} ${word}` : word;
    }
  }
  return [clampText(line1, 13), clampText(line2, 13)].filter(Boolean);
}

interface HeroVectorProps {
  artworkId: HeroArtworkId;
  palette: FlyerVectorPalette;
  originX: number;
  originY: number;
  scale: number;
}

/**
 * Pure flat-fill vector hero illustrations rendered with PDF-safe SVG primitives only.
 * Normalized design space: 300 x 390 anchored near bottom-center (150, 390).
 */
function HeroVectorArtwork({
  artworkId,
  palette,
  originX,
  originY,
  scale,
}: HeroVectorProps) {
  if (artworkId === 'barbell') {
    return (
      <g transform={`translate(${originX}, ${originY}) scale(${scale})`}>
        {/* Geometric power rings inside spotlight */}
        <circle
          cx={152}
          cy={186}
          r={126}
          fill="none"
          stroke={palette.figurePrimaryFill}
          strokeWidth={1.6}
          strokeDasharray="6 6"
          opacity={0.35}
        />
        <circle
          cx={152}
          cy={186}
          r={96}
          fill="none"
          stroke={palette.figurePrimaryFill}
          strokeWidth={1.2}
          opacity={0.22}
        />

        {/* Diagonal Olympic Barbell */}
        <g transform="rotate(-24 152 175)">
          {/* Center Steel Shaft */}
          <rect
            x={26}
            y={168}
            width={252}
            height={12}
            rx={3}
            fill={palette.figurePrimaryFill}
          />
          <rect
            x={82}
            y={170}
            width={140}
            height={3.5}
            fill={palette.figureHighlightFill}
          />
          {/* Knurling marks */}
          <line x1={104} y1={168} x2={104} y2={180} stroke={palette.figureMidFill} strokeWidth={2} />
          <line x1={112} y1={168} x2={112} y2={180} stroke={palette.figureMidFill} strokeWidth={2} />
          <line x1={192} y1={168} x2={192} y2={180} stroke={palette.figureMidFill} strokeWidth={2} />
          <line x1={200} y1={168} x2={200} y2={180} stroke={palette.figureMidFill} strokeWidth={2} />

          {/* Left Bumper Plates */}
          <rect x={54} y={114} width={22} height={120} rx={5} fill={palette.figurePrimaryFill} />
          <rect x={58} y={120} width={5} height={108} rx={2} fill={palette.figureMidFill} />
          <rect x={32} y={128} width={18} height={92} rx={4} fill={palette.figureMidFill} />
          <rect x={18} y={142} width={11} height={64} rx={3} fill={palette.figurePrimaryFill} />
          {/* Left Collar */}
          <rect x={78} y={158} width={9} height={32} rx={2} fill={palette.figureHighlightFill} />

          {/* Right Bumper Plates */}
          <rect x={228} y={114} width={22} height={120} rx={5} fill={palette.figurePrimaryFill} />
          <rect x={232} y={120} width={5} height={108} rx={2} fill={palette.figureMidFill} />
          <rect x={254} y={128} width={18} height={92} rx={4} fill={palette.figureMidFill} />
          <rect x={275} y={142} width={11} height={64} rx={3} fill={palette.figurePrimaryFill} />
          {/* Right Collar */}
          <rect x={217} y={158} width={9} height={32} rx={2} fill={palette.figureHighlightFill} />
        </g>

        {/* Grounded Kettlebell Emblem */}
        <g transform="translate(88, 224)">
          {/* Handle */}
          <path
            d="M 32 54 C 32 16, 98 16, 98 54 L 84 54 C 84 31, 46 31, 46 54 Z"
            fill={palette.figurePrimaryFill}
          />
          {/* Body */}
          <path
            d="M 24 54 L 106 54 C 122 68, 126 98, 114 128 C 107 142, 95 148, 86 150 L 44 150 C 35 148, 23 142, 16 128 C 4 98, 8 68, 24 54 Z"
            fill={palette.figurePrimaryFill}
          />
          {/* Sculpted flat highlight facet */}
          <path
            d="M 34 66 C 24 82, 24 108, 34 132 L 48 132 C 40 110, 40 84, 48 66 Z"
            fill={palette.figureMidFill}
          />
          {/* Center weight emblem */}
          <circle cx={68} cy={104} r={22} fill={palette.circleMidFill} />
          <polygon points="68,89 79,112 57,112" fill={palette.figurePrimaryFill} />
          <rect x={44} y={148} width={42} height={6} rx={2} fill={palette.figureMidFill} />
        </g>

        {/* Dynamic geometric accent bars */}
        <rect x={216} y={76} width={44} height={6} fill={palette.figurePrimaryFill} />
        <rect x={232} y={88} width={28} height={4} fill={palette.figureMidFill} />
        <rect x={36} y={326} width={38} height={6} fill={palette.figurePrimaryFill} />
      </g>
    );
  }

  if (artworkId === 'yoga') {
    return (
      <g transform={`translate(${originX}, ${originY}) scale(${scale})`}>
        {/* Serene concentric geometric halo rings */}
        <circle
          cx={152}
          cy={186}
          r={124}
          fill="none"
          stroke={palette.figurePrimaryFill}
          strokeWidth={1.4}
          opacity={0.28}
        />
        <circle
          cx={152}
          cy={186}
          r={88}
          fill="none"
          stroke={palette.figurePrimaryFill}
          strokeWidth={1.2}
          strokeDasharray="4 6"
          opacity={0.35}
        />

        {/* Stylized geometric lotus petals behind figure */}
        <path
          d="M 152 104 C 134 136, 134 176, 152 204 C 170 176, 170 136, 152 104 Z"
          fill={palette.figureHighlightFill}
          opacity={0.45}
        />
        <path
          d="M 102 132 C 102 166, 122 194, 150 206 C 146 174, 128 148, 102 132 Z"
          fill={palette.figureHighlightFill}
          opacity={0.35}
        />
        <path
          d="M 202 132 C 202 166, 182 194, 154 206 C 158 174, 176 148, 202 132 Z"
          fill={palette.figureHighlightFill}
          opacity={0.35}
        />

        {/* Yoga Tree / Raised-Arms Balance Pose Silhouette */}
        {/* Head */}
        <circle cx={152} cy={92} r={19} fill={palette.figurePrimaryFill} />
        {/* Hair bun accent */}
        <circle cx={166} cy={76} r={7.5} fill={palette.figurePrimaryFill} />

        {/* Raised Arms Forming Graceful Arch */}
        <path
          d="M 152 38 C 122 60, 104 94, 118 128 L 136 130 C 126 102, 136 74, 152 56 C 168 74, 178 102, 168 130 L 186 128 C 200 94, 182 60, 152 38 Z"
          fill={palette.figurePrimaryFill}
        />

        {/* Torso */}
        <path
          d="M 132 122 L 172 122 L 166 210 L 138 210 Z"
          fill={palette.figurePrimaryFill}
        />
        {/* Subtle shoulder/waist contour facet */}
        <path
          d="M 152 124 L 170 124 L 165 208 L 152 208 Z"
          fill={palette.figureMidFill}
        />

        {/* Standing Left Leg */}
        <path
          d="M 138 208 L 156 208 L 152 346 L 135 346 Z"
          fill={palette.figurePrimaryFill}
        />
        {/* Standing Foot */}
        <path d="M 135 342 L 166 348 L 164 356 L 132 356 Z" fill={palette.figurePrimaryFill} />

        {/* Bent Tree-Pose Right Leg */}
        <path
          d="M 154 208 L 214 246 C 222 251, 222 262, 212 267 L 152 292 L 152 272 L 194 254 L 152 230 Z"
          fill={palette.figureMidFill}
        />

        {/* Minimalist Yoga Mat Ground Line */}
        <rect x={68} y={356} width={168} height={8} rx={4} fill={palette.figurePrimaryFill} />
        <rect x={92} y={368} width={120} height={3} rx={1.5} fill={palette.figureMidFill} />
      </g>
    );
  }

  if (artworkId === 'cardio') {
    return (
      <g transform={`translate(${originX}, ${originY}) scale(${scale})`}>
        {/* Speed motion lines */}
        <rect x={24} y={96} width={76} height={5} rx={2.5} fill={palette.figurePrimaryFill} opacity={0.45} />
        <rect x={44} y={114} width={48} height={4} rx={2} fill={palette.figurePrimaryFill} opacity={0.3} />
        <rect x={16} y={208} width={88} height={5} rx={2.5} fill={palette.figurePrimaryFill} opacity={0.4} />
        <rect x={36} y={224} width={54} height={4} rx={2} fill={palette.figurePrimaryFill} opacity={0.28} />

        {/* Forward-leaning Sprinter Silhouette */}
        {/* Head */}
        <circle cx={194} cy={78} r={20} fill={palette.figurePrimaryFill} />

        {/* Torso leaning diagonally */}
        <path
          d="M 164 106 L 194 114 L 166 206 L 130 194 Z"
          fill={palette.figurePrimaryFill}
        />
        <path
          d="M 178 110 L 194 114 L 166 206 L 150 200 Z"
          fill={palette.figureMidFill}
        />

        {/* Leading Right Arm Pumping Forward */}
        <path
          d="M 182 118 L 222 146 L 248 116 L 262 126 L 228 166 C 223 171, 215 171, 210 166 L 172 136 Z"
          fill={palette.figurePrimaryFill}
        />

        {/* Trailing Left Arm Pumping Back */}
        <path
          d="M 162 112 L 116 142 L 88 122 L 76 135 L 112 162 C 118 166, 126 165, 131 160 L 170 130 Z"
          fill={palette.figureMidFill}
        />

        {/* Leading Front Leg Driving Forward */}
        <path
          d="M 152 192 L 224 222 C 232 226, 236 236, 232 245 L 204 316 L 182 308 L 206 244 L 142 216 Z"
          fill={palette.figurePrimaryFill}
        />
        {/* Front Shoe */}
        <polygon points="182,306 218,320 212,332 174,318" fill={palette.figurePrimaryFill} />

        {/* Trailing Back Leg Pushing Off */}
        <path
          d="M 134 196 L 96 254 L 52 296 L 68 312 L 118 268 L 154 214 Z"
          fill={palette.figureMidFill}
        />
        {/* Back Shoe */}
        <polygon points="48,292 68,312 54,326 38,308" fill={palette.figurePrimaryFill} />

        {/* Crisp Cardio Pulse Waveform Base */}
        <polyline
          points="32,354 88,354 104,354 116,326 132,374 148,310 164,364 176,344 192,354 268,354"
          fill="none"
          stroke={palette.figurePrimaryFill}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  // Default: 'athlete' — Bold stylized flat-vector muscular fitness trainer silhouette echoing the reference poster
  return (
    <g transform={`translate(${originX}, ${originY}) scale(${scale})`}>
      {/* Subtle geometric framing arc behind torso */}
      <circle
        cx={156}
        cy={176}
        r={132}
        fill="none"
        stroke={palette.figurePrimaryFill}
        strokeWidth={1.2}
        opacity={0.18}
      />

      {/* Head & Sculpted Hair Contour */}
      <path
        d="M 136 52 C 136 28, 152 16, 174 16 C 194 16, 206 28, 206 48 L 204 64 C 204 82, 194 98, 178 104 C 160 110, 142 98, 138 80 Z"
        fill={palette.figurePrimaryFill}
      />
      {/* Hair Crest */}
      <path
        d="M 138 42 C 142 20, 162 12, 186 14 C 202 16, 210 28, 208 42 C 196 32, 178 30, 160 36 C 150 39, 143 44, 138 42 Z"
        fill={palette.figureMidFill}
      />
      {/* Jaw / Cheek Highlight Plane */}
      <path
        d="M 142 56 L 164 56 L 162 84 C 152 84, 144 74, 142 56 Z"
        fill={palette.figureMidFill}
      />
      <path
        d="M 145 58 L 155 58 L 154 74 C 149 72, 146 66, 145 58 Z"
        fill={palette.figureHighlightFill}
      />

      {/* Neck & Trapezius */}
      <path
        d="M 150 96 L 196 92 L 214 128 L 136 128 Z"
        fill={palette.figurePrimaryFill}
      />
      <path
        d="M 154 98 L 176 96 L 174 126 L 146 126 Z"
        fill={palette.figureMidFill}
      />

      {/* Broad Shoulders & Upper Torso */}
      <path
        d="M 114 126 C 134 118, 216 118, 238 134 C 258 148, 266 176, 258 212 L 244 268 L 222 290 L 128 290 L 104 248 C 94 218, 92 174, 102 146 C 106 135, 109 129, 114 126 Z"
        fill={palette.figurePrimaryFill}
      />

      {/* Sculpted Chest & Abdominal Planes */}
      <path
        d="M 134 146 C 156 142, 184 142, 206 150 L 202 194 C 182 200, 152 200, 134 190 Z"
        fill={palette.figureMidFill}
      />
      <path
        d="M 140 152 C 156 149, 174 150, 186 154 L 184 176 C 168 180, 152 179, 140 173 Z"
        fill={palette.figureHighlightFill}
        opacity={0.7}
      />
      {/* Core contour bars */}
      <rect x={148} y={204} width={22} height={14} rx={4} fill={palette.figureMidFill} />
      <rect x={176} y={204} width={22} height={14} rx={4} fill={palette.figureMidFill} />
      <rect x={150} y={224} width={20} height={14} rx={4} fill={palette.figureMidFill} />
      <rect x={176} y={224} width={20} height={14} rx={4} fill={palette.figureMidFill} />

      {/* Left Arm (Viewer Left) Reaching Forward in Flex Pose */}
      <path
        d="M 104 140 C 82 154, 68 186, 66 226 C 65 244, 72 258, 86 264 L 146 278 C 158 280, 166 272, 166 262 C 166 250, 158 242, 146 240 L 106 230 L 114 178 Z"
        fill={palette.figurePrimaryFill}
      />
      <path
        d="M 100 154 C 86 168, 78 192, 78 220 L 96 224 C 98 198, 104 176, 114 162 Z"
        fill={palette.figureMidFill}
      />

      {/* Right Arm (Viewer Right) Prominent Sculpted Bicep & Forearm Cross-Flex */}
      <path
        d="M 234 134 C 260 144, 276 174, 274 214 C 272 248, 256 274, 228 282 L 138 286 C 122 286, 112 276, 112 262 C 112 248, 122 238, 138 238 L 214 236 L 222 184 Z"
        fill={palette.figurePrimaryFill}
      />
      {/* Deltoid & Bicep Highlight Planes */}
      <path
        d="M 236 146 C 254 156, 262 178, 260 208 C 258 232, 248 250, 228 258 L 220 238 C 234 228, 240 212, 242 190 C 242 172, 240 158, 236 146 Z"
        fill={palette.figureMidFill}
      />
      <path
        d="M 244 156 C 254 168, 258 184, 255 202 C 250 192, 246 176, 244 156 Z"
        fill={palette.figureHighlightFill}
      />
      {/* Forearm Highlight */}
      <path
        d="M 142 248 L 216 246 L 212 262 L 142 264 Z"
        fill={palette.figureHighlightFill}
        opacity={0.75}
      />

      {/* Athletic Lower Waist / Shorts Transition Anchored to Bottom */}
      <path
        d="M 122 288 L 228 288 L 246 390 L 96 390 Z"
        fill={palette.figureMidFill}
      />
      {/* Waistband & Seam Geometry */}
      <rect x={120} y={288} width={110} height={14} fill={palette.figurePrimaryFill} />
      <line
        x1={120}
        y1={302}
        x2={230}
        y2={302}
        stroke={palette.figureHighlightFill}
        strokeWidth={2}
      />
      <path
        d="M 134 304 L 184 304 L 170 390 L 114 390 Z"
        fill={palette.figureHighlightFill}
        opacity={0.45}
      />
      <line
        x1={184}
        y1={304}
        x2={172}
        y2={390}
        stroke={palette.figurePrimaryFill}
        strokeWidth={2.5}
      />
    </g>
  );
}

export function FlyerCanvas({
  headlineTop,
  headlineMain,
  ctaText,
  website,
  showPromo,
  promoTitle,
  promoSubtext,
  artworkId,
  servicesHeading,
  services,
  studioName,
  studioTagline,
  phone,
  addressLine1,
  addressLine2,
  hours,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerY = marginPt;
  const innerH = heightPt - marginPt * 2;
  const yScale = innerH / 720;
  const sy = (offset: number) => innerY + offset * yScale;

  // Left safe content x-anchor comfortably inside 36pt safe margin
  const leftX = marginPt + 12;

  const displayHeadlineTop = clampText(headlineTop || 'SHAPE YOUR', 24).toUpperCase();
  const displayHeadlineMain = clampText(headlineMain || 'BODY', 18).toUpperCase();
  const displayCta = clampText(ctaText || 'JOIN NOW', 22).toUpperCase();
  const displayWebsite = clampText(website, 42).toUpperCase();
  const displayServicesHeading = clampText(
    servicesHeading || 'OUR SERVICES',
    28
  ).toUpperCase();
  const displayStudioName = clampText(studioName || 'IRON PEAK', 24).toUpperCase();
  const displayStudioTagline = clampText(studioTagline, 26).toUpperCase();
  const displayPhone = clampText(phone, 28);
  const displayAddress1 = clampText(addressLine1, 44);
  const displayAddress2 = clampText(addressLine2, 44);
  const displayHours = clampText(hours, 44);

  const visibleServices = services.slice(0, 8);
  const topHeadlineSize = getTopHeadlineFontSize(displayHeadlineTop);
  const mainHeadlineSize = getMainHeadlineFontSize(displayHeadlineMain);
  const studioNameSize = getStudioNameFontSize(displayStudioName);

  const ctaWidth = Math.max(152, Math.min(252, displayCta.length * 13.5 + 42));
  const ctaHeight = 40;
  const ctaY = sy(168);

  // Focal dual-circle spotlight coordinates
  const topCircleCx = widthPt - 14;
  const topCircleCy = sy(108);
  const topCircleR = 72;

  const mainCircleCx = widthPt * 0.725;
  const mainCircleCy = sy(404);
  const mainCircleR = Math.min(196, widthPt * 0.322);

  // Promo badge coordinates (positioned cleanly inside 36pt safe margin)
  const promoLines = splitBadgeLines(promoTitle, 11);
  const displayPromoSub = clampText(promoSubtext, 24).toUpperCase();
  const hasPromoBadge =
    showPromo && (promoLines.length > 0 || displayPromoSub.length > 0);
  const promoBadgeCx = widthPt - marginPt - 64;
  const promoBadgeCy = sy(142);
  const promoBadgeR = 54;

  // Hero vector illustration placement tailored to each artwork's composition
  const isFullHeightAthlete = artworkId === 'athlete';
  const heroScale = isFullHeightAthlete
    ? Math.min(1.42, (heightPt - (mainCircleCy - mainCircleR + 10)) / 380)
    : paper.id === 'a4'
      ? 1.02
      : 0.96;
  const heroOriginX = isFullHeightAthlete
    ? mainCircleCx - 166 * heroScale
    : mainCircleCx - 152 * heroScale;
  const heroOriginY = isFullHeightAthlete
    ? heightPt - 390 * heroScale
    : mainCircleCy - 198 * heroScale;

  // Contact rows dynamic vertical flow
  const hasStudioTagline = displayStudioTagline.length > 0;
  const studioBaseY = sy(554);
  const taglineY = studioBaseY + 25;
  const ruleY = hasStudioTagline ? taglineY + 13 : studioBaseY + 13;

  let nextContactY = ruleY + 24;
  const phoneRowY = displayPhone ? nextContactY : null;
  if (displayPhone) {
    nextContactY += 22;
  }
  const hasAddress = displayAddress1.length > 0 || displayAddress2.length > 0;
  const addressRowY = hasAddress ? nextContactY : null;
  if (hasAddress) {
    nextContactY += displayAddress1 && displayAddress2 ? 32 : 20;
  }
  const hoursRowY = displayHours ? nextContactY : null;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayStudioName} - Promotional Fitness Flyer`}
      >
        {/* Full-bleed flat poster background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle outer hairline border on Ink Saver for clean handout framing */}
        {themeId === 'ink-saver' ? (
          <rect
            x={marginPt - 10}
            y={marginPt - 10}
            width={widthPt - (marginPt - 10) * 2}
            height={heightPt - (marginPt - 10) * 2}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth={0.9}
          />
        ) : null}

        {/* Right-Side Secondary Upper-Right Spotlight Circle (layered flat fills, zero gradients/filters) */}
        <g>
          <circle
            cx={topCircleCx}
            cy={topCircleCy}
            r={topCircleR}
            fill={palette.circleOuterFill}
            stroke={palette.circleStroke ?? 'none'}
            strokeWidth={palette.circleStroke ? 1 : 0}
          />
          <circle
            cx={topCircleCx}
            cy={topCircleCy}
            r={topCircleR * 0.78}
            fill={palette.circleMidFill}
          />
        </g>

        {/* Right-Side Main Focal Spotlight Circle */}
        <g>
          <circle
            cx={mainCircleCx}
            cy={mainCircleCy}
            r={mainCircleR}
            fill={palette.circleOuterFill}
            stroke={palette.circleStroke ?? 'none'}
            strokeWidth={palette.circleStroke ? 1.25 : 0}
          />
          <circle
            cx={mainCircleCx}
            cy={mainCircleCy}
            r={mainCircleR * 0.84}
            fill={palette.circleMidFill}
          />
          <circle
            cx={mainCircleCx}
            cy={mainCircleCy}
            r={mainCircleR * 0.62}
            fill={palette.circleCoreFill}
          />
        </g>

        {/* Selectable 100% Pure-Vector Hero Illustration */}
        <HeroVectorArtwork
          artworkId={artworkId}
          palette={palette}
          originX={heroOriginX}
          originY={heroOriginY}
          scale={heroScale}
        />

        {/* Signature Left Vertical Accent Rail */}
        {palette.leftRailInset ? (
          <rect
            x={marginPt - 2}
            y={innerY}
            width={palette.leftRailWidth}
            height={innerH}
            fill={palette.leftRailFill}
          />
        ) : (
          <rect
            x={0}
            y={0}
            width={palette.leftRailWidth}
            height={heightPt}
            fill={palette.leftRailFill}
          />
        )}

        {/* Top-Left Headline Lockup */}
        <g>
          <text
            x={leftX}
            y={sy(50)}
            fill={palette.accentText}
            fontFamily={SANS_FONT}
            fontSize={topHeadlineSize}
            fontWeight={700}
            letterSpacing={1.2}
            dominantBaseline="alphabetic"
          >
            {displayHeadlineTop}
          </text>

          <text
            x={leftX - 3}
            y={sy(124)}
            fill={palette.headlineMainFill}
            fontFamily={SANS_FONT}
            fontSize={mainHeadlineSize}
            fontWeight={700}
            letterSpacing={-1.6}
            dominantBaseline="alphabetic"
          >
            {displayHeadlineMain}
          </text>

          {/* Reference Poster Signature Dash + Square Motif */}
          <rect
            x={leftX}
            y={sy(144)}
            width={92}
            height={7}
            fill={palette.accentPrimary}
          />
          <rect
            x={leftX + 104}
            y={sy(144)}
            width={8}
            height={7}
            fill={palette.accentPrimary}
          />
        </g>

        {/* CTA Banner & Website URL */}
        <g>
          <rect
            x={leftX}
            y={ctaY}
            width={ctaWidth}
            height={ctaHeight}
            fill={palette.ctaFill}
            stroke={palette.ctaStroke ?? 'none'}
            strokeWidth={palette.ctaStroke ? 1.25 : 0}
          />
          <text
            x={leftX + ctaWidth / 2}
            y={ctaY + 26.5}
            fill={palette.ctaTextFill}
            fontFamily={SANS_FONT}
            fontSize={19}
            fontWeight={700}
            letterSpacing={0.8}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayCta}
          </text>

          {displayWebsite ? (
            <text
              x={leftX}
              y={ctaY + ctaHeight + 22}
              fill={palette.accentText}
              fontFamily={SANS_FONT}
              fontSize={11.5}
              fontWeight={700}
              letterSpacing={0.8}
              dominantBaseline="alphabetic"
            >
              {displayWebsite}
            </text>
          ) : null}
        </g>

        {/* Optional Promotional Offer Badge */}
        {hasPromoBadge ? (
          <g>
            <circle
              cx={promoBadgeCx}
              cy={promoBadgeCy}
              r={promoBadgeR}
              fill={palette.badgeFill}
              stroke={palette.badgeRingStroke}
              strokeWidth={2.2}
            />
            <circle
              cx={promoBadgeCx}
              cy={promoBadgeCy}
              r={promoBadgeR - 6}
              fill="none"
              stroke={palette.badgeRingStroke}
              strokeWidth={0.9}
              strokeDasharray="3 3"
            />
            {promoLines.length === 1 ? (
              <text
                x={promoBadgeCx}
                y={promoBadgeCy - (displayPromoSub ? 2 : -4)}
                fill={palette.badgeTitleFill}
                fontFamily={SANS_FONT}
                fontSize={promoLines[0].length > 9 ? 11.5 : 13.5}
                fontWeight={700}
                letterSpacing={0.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {promoLines[0]}
              </text>
            ) : promoLines.length >= 2 ? (
              <>
                <text
                  x={promoBadgeCx}
                  y={promoBadgeCy - (displayPromoSub ? 9 : 2)}
                  fill={palette.badgeTitleFill}
                  fontFamily={SANS_FONT}
                  fontSize={12}
                  fontWeight={700}
                  letterSpacing={0.35}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {promoLines[0]}
                </text>
                <text
                  x={promoBadgeCx}
                  y={promoBadgeCy + (displayPromoSub ? 6 : 13)}
                  fill={palette.badgeTitleFill}
                  fontFamily={SANS_FONT}
                  fontSize={12}
                  fontWeight={700}
                  letterSpacing={0.35}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {promoLines[1]}
                </text>
              </>
            ) : null}

            {displayPromoSub ? (
              <text
                x={promoBadgeCx}
                y={promoBadgeCy + 22}
                fill={palette.badgeSubFill}
                fontFamily={SANS_FONT}
                fontSize={7.8}
                fontWeight={700}
                letterSpacing={0.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayPromoSub}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* Middle-Left Services Section */}
        <g>
          <text
            x={leftX}
            y={sy(296)}
            fill={palette.accentText}
            fontFamily={SANS_FONT}
            fontSize={14.5}
            fontWeight={700}
            letterSpacing={0.8}
            dominantBaseline="alphabetic"
          >
            {displayServicesHeading}
          </text>

          {visibleServices.map((service, idx) => {
            const rowY = sy(322 + idx * 22);
            return (
              <g key={`${idx}-${service}`}>
                <circle
                  cx={leftX + 7}
                  cy={rowY - 4}
                  r={2.3}
                  fill={palette.bodyTextFill}
                />
                <text
                  x={leftX + 18}
                  y={rowY}
                  fill={palette.bodyTextFill}
                  fontFamily={SANS_FONT}
                  fontSize={12}
                  fontWeight={700}
                  letterSpacing={0.45}
                  dominantBaseline="alphabetic"
                >
                  {clampText(service, 30).toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>

        {/* Bottom-Left Studio Identity & Contact Block */}
        <g>
          <text
            x={leftX}
            y={studioBaseY}
            fill={palette.accentText}
            fontFamily={SANS_FONT}
            fontSize={studioNameSize}
            fontWeight={700}
            letterSpacing={0.6}
            dominantBaseline="alphabetic"
          >
            {displayStudioName}
          </text>

          {hasStudioTagline ? (
            <text
              x={leftX}
              y={taglineY}
              fill={palette.accentText}
              fontFamily={SANS_FONT}
              fontSize={displayStudioTagline.length > 18 ? 14.5 : 18.5}
              fontWeight={700}
              letterSpacing={0.8}
              dominantBaseline="alphabetic"
            >
              {displayStudioTagline}
            </text>
          ) : null}

          <rect
            x={leftX}
            y={ruleY}
            width={34}
            height={2.5}
            fill={palette.ruleFill}
          />

          {/* Phone Row */}
          {phoneRowY !== null ? (
            <g>
              {/* Pure Vector Phone Icon */}
              <path
                d={`M ${leftX + 2.2} ${phoneRowY - 9.5} C ${leftX + 1.2} ${phoneRowY - 8.5}, ${leftX + 1.2} ${phoneRowY - 5.2}, ${leftX + 3.8} ${phoneRowY - 2.6} C ${leftX + 6.4} ${phoneRowY}, ${leftX + 9.7} ${phoneRowY}, ${leftX + 10.7} ${phoneRowY - 1} L ${leftX + 11.8} ${phoneRowY - 2.1} C ${leftX + 12.2} ${phoneRowY - 2.5}, ${leftX + 12.1} ${phoneRowY - 3.2}, ${leftX + 11.6} ${phoneRowY - 3.6} L ${leftX + 9.8} ${phoneRowY - 4.8} C ${leftX + 9.3} ${phoneRowY - 5.1}, ${leftX + 8.7} ${phoneRowY - 5}, ${leftX + 8.3} ${phoneRowY - 4.6} L ${leftX + 7.7} ${phoneRowY - 4} C ${leftX + 6.6} ${phoneRowY - 4.5}, ${leftX + 5.7} ${phoneRowY - 5.4}, ${leftX + 5.2} ${phoneRowY - 6.5} L ${leftX + 5.8} ${phoneRowY - 7.1} C ${leftX + 6.2} ${phoneRowY - 7.5}, ${leftX + 6.3} ${phoneRowY - 8.1}, ${leftX + 6} ${phoneRowY - 8.6} L ${leftX + 4.8} ${phoneRowY - 10.4} C ${leftX + 4.4} ${phoneRowY - 10.9}, ${leftX + 3.7} ${phoneRowY - 11}, ${leftX + 3.3} ${phoneRowY - 10.6} Z`}
                fill={palette.accentText}
              />
              <text
                x={leftX + 20}
                y={phoneRowY - 1}
                fill={palette.bodyTextFill}
                fontFamily={SANS_FONT}
                fontSize={10.5}
                fontWeight={400}
                letterSpacing={0.2}
                dominantBaseline="alphabetic"
              >
                {displayPhone}
              </text>
            </g>
          ) : null}

          {/* Address Row */}
          {addressRowY !== null ? (
            <g>
              {/* Pure Vector Location Pin Icon */}
              <path
                d={`M ${leftX + 6.5} ${addressRowY - 11.5} C ${leftX + 3.7} ${addressRowY - 11.5}, ${leftX + 1.5} ${addressRowY - 9.3}, ${leftX + 1.5} ${addressRowY - 6.5} C ${leftX + 1.5} ${addressRowY - 3.2}, ${leftX + 6.5} ${addressRowY + 1.5}, ${leftX + 6.5} ${addressRowY + 1.5} C ${leftX + 6.5} ${addressRowY + 1.5}, ${leftX + 11.5} ${addressRowY - 3.2}, ${leftX + 11.5} ${addressRowY - 6.5} C ${leftX + 11.5} ${addressRowY - 9.3}, ${leftX + 9.3} ${addressRowY - 11.5}, ${leftX + 6.5} ${addressRowY - 11.5} Z`}
                fill={palette.accentText}
              />
              <circle
                cx={leftX + 6.5}
                cy={addressRowY - 6.6}
                r={2}
                fill={palette.pageFill}
              />
              {displayAddress1 ? (
                <text
                  x={leftX + 20}
                  y={addressRowY - 1.5}
                  fill={palette.bodyTextFill}
                  fontFamily={SANS_FONT}
                  fontSize={10.2}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {displayAddress1}
                </text>
              ) : null}
              {displayAddress2 ? (
                <text
                  x={leftX + 20}
                  y={addressRowY + (displayAddress1 ? 12 : -1.5)}
                  fill={palette.bodyTextFill}
                  fontFamily={SANS_FONT}
                  fontSize={10.2}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {displayAddress2}
                </text>
              ) : null}
            </g>
          ) : null}

          {/* Optional Operating Hours Row */}
          {hoursRowY !== null ? (
            <g>
              {/* Pure Vector Clock Icon */}
              <circle
                cx={leftX + 6.5}
                cy={hoursRowY - 4.5}
                r={5}
                fill="none"
                stroke={palette.accentText}
                strokeWidth={1.35}
              />
              <polyline
                points={`${leftX + 6.5},${hoursRowY - 7.3} ${leftX + 6.5},${hoursRowY - 4.5} ${leftX + 8.6},${hoursRowY - 3.4}`}
                fill="none"
                stroke={palette.accentText}
                strokeWidth={1.35}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={leftX + 20}
                y={hoursRowY - 1}
                fill={palette.mutedTextFill}
                fontFamily={SANS_FONT}
                fontSize={9.6}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {displayHours}
              </text>
            </g>
          ) : null}
        </g>

        {/* Conditional Centered Footer Watermark (Free Tier + Free Theme ONLY) */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={heightPt - 14}
            fill="#94A3B8"
            fontFamily={SANS_FONT}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
