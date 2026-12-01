/**
 * Resolves responsive WebP sources from local /images/aura/<slug>.webp assets.
 */
export function getResponsiveImage(
  assetPath: string,
  preferFull = false
): {
  src: string;
  srcSet: string;
  fallbackSrc: string;
} {
  const heroMatch = assetPath.match(/\/images\/aura\/(hero-campaign)(?:-\d+)?\.webp$/i);
  if (heroMatch) {
    const small = `/images/aura/hero-campaign-800.webp`;
    const large = `/images/aura/hero-campaign-1600.webp`;
    return {
      src: preferFull ? large : small,
      srcSet: `${small} 800w, ${large} 1600w`,
      fallbackSrc: large,
    };
  }

  const match = assetPath.match(/\/images\/aura\/([^/]+?)(?:-\d+)?\.webp$/i);
  if (!match) {
    return {
      src: assetPath,
      srcSet: assetPath,
      fallbackSrc: assetPath,
    };
  }

  const slug = match[1];
  const small = `/images/aura/${slug}-480.webp`;
  const large = `/images/aura/${slug}-1000.webp`;

  return {
    src: preferFull ? large : small,
    srcSet: `${small} 480w, ${large} 1000w`,
    fallbackSrc: large,
  };
}
