import React, { useState } from 'react';
import { getResponsiveImage } from '../utils/imageSources';

interface ResponsiveImgProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  srcPath: string;
  preferFull?: boolean;
  sizes: string;
  width: number;
  height: number;
}

export const ResponsiveImg: React.FC<ResponsiveImgProps> = ({
  srcPath,
  preferFull = false,
  sizes,
  width,
  height,
  alt,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}) => {
  const { src, srcSet, fallbackSrc } = getResponsiveImage(srcPath, preferFull);
  const [useFallback, setUseFallback] = useState(false);

  return (
    <img
      src={useFallback ? fallbackSrc : src}
      srcSet={useFallback ? undefined : srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
      {...rest}
    />
  );
};
