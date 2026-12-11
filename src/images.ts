import manifest from './assets/projects/manifest.json';

const files = import.meta.glob<string>('./assets/projects/*.webp', { eager: true, import: 'default' });

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/** Look up a project screenshot by its key (file name without size suffix). */
export function projectImage(key: string): ResponsiveImage | undefined {
  const size = (manifest as Record<string, { width: number; height: number }>)[key];
  const small = files[`./assets/projects/${key}-640.webp`];
  const large = files[`./assets/projects/${key}-1200.webp`];
  if (!size || !small || !large) return undefined;
  return { src: large, srcSet: `${small} 640w, ${large} 1200w`, width: size.width, height: size.height };
}
