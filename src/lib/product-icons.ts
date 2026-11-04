import type { LucideIcon } from "lucide-react";
import {
  Box,
  Briefcase,
  Cloud,
  Crown,
  Feather,
  Gem,
  Globe2,
  Hand,
  Layers,
  Package,
  Ruler,
  Shell,
  Sparkle,
  Sparkles,
  Star,
  Wand,
  Waves,
} from "lucide-react";

/**
 * Icon registry for craft-detail rows.
 *
 * Products are stored in the database (Supabase) or the local JSON file as
 * plain data — React components cannot be serialised — so each detail row
 * stores the NAME of an icon from this registry and the UI resolves it back
 * to a component at render time.
 */
export const PRODUCT_ICONS: Record<string, LucideIcon> = {
  box: Box,
  briefcase: Briefcase,
  cloud: Cloud,
  crown: Crown,
  feather: Feather,
  gem: Gem,
  globe: Globe2,
  hand: Hand,
  layers: Layers,
  package: Package,
  ruler: Ruler,
  shell: Shell,
  sparkle: Sparkle,
  sparkles: Sparkles,
  star: Star,
  wand: Wand,
  waves: Waves,
};

/** Sorted icon names for the admin form's icon picker. */
export const PRODUCT_ICON_OPTIONS = Object.keys(PRODUCT_ICONS).sort();

/** Resolve an icon name (tolerant) — falls back to the house default: Gem. */
export function resolveProductIcon(name?: string | null): LucideIcon {
  if (!name) return Gem;
  return PRODUCT_ICONS[name.toLowerCase().trim()] ?? Gem;
}
