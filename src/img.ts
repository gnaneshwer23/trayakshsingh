/** Responsive WebP sources for a portfolio photo (built by scripts/images-build.mjs). */
export function srcSet(src: string): string | undefined {
  const m = src.match(/^\/images\/([^/]+)\.(png|jpe?g)$/i);
  if (!m) return undefined;
  return `/images/opt/${m[1]}-640.webp 640w, /images/opt/${m[1]}-1280.webp 1280w`;
}
