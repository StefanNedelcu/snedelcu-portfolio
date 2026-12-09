import type { LayerId } from './cv/cv';

interface LayerStyle {
  /** Background and text colour classes. */
  colors: string;
  /** Secondary text colour, set as `--soft` for dates, places, and tools. */
  soft: string;
  /** Heading width: each layer is narrower than the one above it. */
  stretch: string;
}

export const layerStyles: Record<LayerId, LayerStyle> = {
  browser: {
    colors: 'bg-l1 text-l1-fg',
    soft: 'var(--color-l1-soft)',
    stretch: 'font-stretch-125%',
  },
  'full-stack': {
    colors: 'bg-l2 text-l2-fg',
    soft: 'var(--color-l2-soft)',
    stretch: 'font-stretch-108%',
  },
  services: {
    colors: 'bg-l3 text-l3-fg',
    soft: 'var(--color-l3-soft)',
    stretch: 'font-stretch-92%',
  },
  platform: {
    colors: 'bg-l4 text-l4-fg',
    soft: 'var(--color-l4-soft)',
    stretch: 'font-stretch-75%',
  },
};
