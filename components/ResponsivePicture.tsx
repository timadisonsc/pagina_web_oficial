import { getImageProps } from "next/image";

type ResponsivePictureProps = {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  className?: string;
  priority?: boolean;
  desktopSizes?: string;
  mobileSizes?: string;
  quality?: number;
};

/**
 * Renderiza un `<picture>` optimizado con `next/image` (`getImageProps`)
 * para entregar fotos verticales en móvil y panorámicas en tablet/escritorio,
 * evitando zoom forzado y pixelado en contenedores `object-fit: cover`.
 */
export function ResponsivePicture({
  desktopSrc,
  mobileSrc,
  alt,
  className,
  priority = false,
  desktopSizes = "100vw",
  mobileSizes = "135vw",
  quality = 90,
}: ResponsivePictureProps) {
  const common = {
    alt,
    fill: true,
    priority,
    quality,
  };

  const {
    props: { srcSet: mobileSrcSet, sizes: resolvedMobileSizes },
  } = getImageProps({
    ...common,
    src: mobileSrc,
    sizes: mobileSizes,
  });

  const {
    props: { srcSet: desktopSrcSet, ...desktopImgProps },
  } = getImageProps({
    ...common,
    src: desktopSrc,
    sizes: desktopSizes,
  });

  return (
    <picture className="responsive-picture">
      <source
        media="(max-width: 760px)"
        srcSet={mobileSrcSet}
        sizes={resolvedMobileSizes}
      />
      <img
        {...desktopImgProps}
        srcSet={desktopSrcSet}
        alt={alt}
        className={className}
      />
    </picture>
  );
}
