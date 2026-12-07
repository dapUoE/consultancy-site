import type { ImageMetadata } from 'astro';
import linktwos from '../assets/work/linktwos.jpg';
import mandatedeck from '../assets/work/mandatedeck.jpg';
import morphose from '../assets/work/morphose.jpg';
import translation from '../assets/work/translation-platform.jpg';
import tinker from '../assets/work/tinker-tailor.jpg';
import blockmediary from '../assets/work/blockmediary.jpg';

export const shots: Record<string, ImageMetadata> = {
  linktwos, mandatedeck, morphose, 'ai-translation-platform': translation,
  'tinker-tailor': tinker, blockmediary,
};

// Panel colour behind each screenshot, and the text colour that sits on it.
export const tints: Record<string, string> = {
  linktwos: '#c9dcff', mandatedeck: '#1f1d40', morphose: '#d9d4cb', 'ai-translation-platform': '#bfeecb',
  'tinker-tailor': '#f6c7ab', blockmediary: '#ffe07a',
};
const light = ['mandatedeck'];
export const fg = (slug: string) => (light.includes(slug) ? '#ffffff' : '#0a0a0a');
