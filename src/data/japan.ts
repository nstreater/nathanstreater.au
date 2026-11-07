import type { ImageMetadata } from 'astro';
import { alt } from './japan-alt';

// Photos are grouped by region folder under src/assets/japan-2026/, in the order
// they appeared on the old Squarespace page. To curate, delete or rename files there.
// `cover` is the file used for that region on the Life page (defaults to the first photo).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/japan-2026/*/*.{jpg,jpeg,png}', { eager: true });

export const regions = ([
  { slug: 'hokkaido', name: 'Hokkaido' },
  { slug: 'tokyo', name: 'Tokyo', cover: '21-img_2387.jpg' },
  { slug: 'kyoto', name: 'Kyoto' },
  { slug: 'osaka-nara-katsuoji', name: 'Osaka, Nara and Katsuoji' },
  { slug: 'hiroshima', name: 'Hiroshima' },
] as { slug: string; name: string; cover?: string }[]).map((r) => {
  const entries = Object.entries(files)
    .filter(([path]) => path.includes(`/japan-2026/${r.slug}/`))
    .sort(([a], [b]) => a.localeCompare(b));
  const cover = entries.find(([path]) => r.cover && path.endsWith(`/${r.cover}`)) ?? entries[0];
  return {
    ...r,
    photos: entries.map(([path, mod], i) => {
      const num = path.split('/').pop()!.slice(0, 2);
      return {
        src: mod.default,
        alt: alt[r.slug]?.[num] ?? `${r.name}, photo ${i + 1} of ${entries.length}`,
      };
    }),
    cover: cover[1].default,
  };
});
