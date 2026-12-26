export interface ComponentShowcaseItem {
  id: string;
  name: string;
  source: string;
  summary: string;
  hasDot?: boolean;
  iconKey:
    | "metric"
    | "hover-preview"
    | "spotlight"
    | "notch-nav"
    | "shimmer"
    | "empty-state"
    | "question"
    | "dialog"
    | "theme";
}

export const componentItems: ComponentShowcaseItem[] = [
  {
    id: "metric-card",
    name: "Metric Card",
    source: "CO-PO Attainment Calculator",
    summary:
      "Tone-mapped KPI stat card with top accent stripe, animated entrance, and Lucide icon badge.",
    hasDot: true,
    iconKey: "metric",
  },
  {
    id: "hover-preview",
    name: "Hover Preview",
    source: "Portfolio UI System",
    summary:
      "Cursor-following floating website preview triggered by inline colored-underlined links.",
    hasDot: true,
    iconKey: "hover-preview",
  },
  {
    id: "lines-spotlight",
    name: "Lines Spotlight",
    source: "Portfolio UI System",
    summary:
      "Reactive radial cursor mask illuminating architectural hairline grid borders.",
    hasDot: false,
    iconKey: "spotlight",
  },
  {
    id: "notch-nav",
    name: "Notch Nav",
    source: "Portfolio Navigation",
    summary:
      "Scroll-spy icon navigation that smoothly expands the active route into a labeled pill.",
    hasDot: true,
    iconKey: "notch-nav",
  },
  {
    id: "shimmer-button",
    name: "Shimmer Hover Button",
    source: "Portfolio Actions",
    summary:
      "High-contrast action button with a 20-degree diagonal light sweep and inset arrow box.",
    hasDot: true,
    iconKey: "shimmer",
  },
  {
    id: "empty-state",
    name: "Empty State",
    source: "CO-PO Attainment Calculator",
    summary:
      "Dashed architectural placeholder block with circular icon frame, helper copy, and recovery action.",
    hasDot: true,
    iconKey: "empty-state",
  },
  {
    id: "question-card",
    name: "Question Card",
    source: "Passion Maths Study",
    summary:
      "Bilingual NCERT exercise & step-by-step solution block with math formula formatting.",
    hasDot: true,
    iconKey: "question",
  },
  {
    id: "confirm-dialog",
    name: "Confirm Dialog",
    source: "CO-PO Attainment Calculator",
    summary:
      "Accessible confirmation modal with tone-aware action guards and keyboard Escape handling.",
    hasDot: true,
    iconKey: "dialog",
  },
  {
    id: "theme-toggle",
    name: "Theme Toggle",
    source: "CO-PO & Portfolio",
    summary:
      "Dark/Light mode switcher powered by a circular View Transition reveal from pointer origin.",
    hasDot: true,
    iconKey: "theme",
  },
];
