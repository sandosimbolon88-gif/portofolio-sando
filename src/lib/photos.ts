import type { ImageMetadata } from 'astro';

// Semua foto di src/assets/photos/<slug>/ dimuat otomatis dan dioptimasi saat build.
const programPhotos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP}',
  { eager: true },
);

const profilePhotos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/profile.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP}',
  { eager: true },
);

export type Photo = { src: ImageMetadata; file: string };

export function getProgramPhotos(slug: string): Photo[] {
  const prefix = `/src/assets/photos/${slug}/`;
  return Object.entries(programPhotos)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, mod]) => ({ src: mod.default, file: path.slice(prefix.length) }));
}

export function getProfilePhoto(): ImageMetadata | undefined {
  return Object.values(profilePhotos)[0]?.default;
}
