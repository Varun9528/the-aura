import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ResponsiveImg } from './ResponsiveImg';

interface ProductImageGalleryProps {
  images: string[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  productName: string;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  activeIndex,
  onChangeIndex,
  productName,
}) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIdx = Math.min(activeIndex, Math.max(0, images.length - 1));
  const currentSrc = images[safeIdx] ?? images[0];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [currentSrc]);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((safeIdx + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((safeIdx - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen, hasMultiple, images.length, onChangeIndex, safeIdx]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.4, +(z + 0.4).toFixed(1)));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.4).toFixed(1));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#332820]/12 bg-[#EDE4D5]">
        <div
          className={`flex h-full w-full items-center justify-center ${
            zoom > 1
              ? dragging
                ? 'cursor-grabbing touch-none'
                : 'cursor-grab touch-none'
              : 'touch-pan-y'
          }`}
          onTouchStart={(e) => {
            if (zoom === 1 && hasMultiple && e.touches.length === 1) {
              touchStartX.current = e.touches[0].clientX;
            }
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || zoom > 1 || !hasMultiple) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 45) {
              onChangeIndex(
                dx < 0 ? (safeIdx + 1) % images.length : (safeIdx - 1 + images.length) % images.length
              );
            }
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            setDragging(true);
            setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
          }}
          onPointerMove={(e) => {
            if (!dragging || zoom <= 1) return;
            setOffset({
              x: Math.max(-220, Math.min(220, e.clientX - dragStart.x)),
              y: Math.max(-240, Math.min(240, e.clientY - dragStart.y)),
            });
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <div
            className="h-full w-full transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            }}
          >
            <ResponsiveImg
              srcPath={currentSrc}
              preferFull={true}
              sizes="(max-width: 1024px) 92vw, 46vw"
              width={900}
              height={1200}
              loading="eager"
              decoding="sync"
              alt={productName}
              draggable={false}
              className="h-full w-full select-none object-cover object-top"
            />
          </div>
        </div>

        {/* Zoom & Fullscreen Controls */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 border border-[#332820]/15 bg-[#F5F0E8]/92 px-2.5 py-1.5 text-[#29231F]">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="p-1 transition-opacity hover:opacity-70 disabled:opacity-35"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[34px] text-center text-[10px] font-medium tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= 2.4}
            aria-label="Zoom in"
            className="p-1 transition-opacity hover:opacity-70 disabled:opacity-35"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset zoom"
              className="p-1 transition-opacity hover:opacity-70"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <span className="mx-0.5 h-3.5 w-px bg-[#332820]/18" />
          <button
            type="button"
            onClick={() => setFullscreenOpen(true)}
            aria-label="Open full-screen view"
            className="p-1 transition-opacity hover:opacity-70"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => onChangeIndex((safeIdx - 1 + images.length) % images.length)}
              aria-label="Previous view"
              className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[#332820]/20 bg-[#F5F0E8]/92 text-[#29231F] transition-colors hover:bg-[#332820] hover:text-[#F5F0E8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((safeIdx + 1) % images.length)}
              aria-label="Next view"
              className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-[#332820]/20 bg-[#F5F0E8]/92 text-[#29231F] transition-colors hover:bg-[#332820] hover:text-[#F5F0E8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {images.map((imgSrc, idx) => (
            <button
              key={imgSrc}
              type="button"
              onClick={() => onChangeIndex(idx)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-all ${
                safeIdx === idx ? 'border-[#332820]' : 'border-[#332820]/20 opacity-65 hover:opacity-100'
              }`}
            >
              <ResponsiveImg
                srcPath={imgSrc}
                sizes="64px"
                width={160}
                height={213}
                alt={`${productName} view ${idx + 1}`}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} full-screen photograph`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29231F]/94 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Close full-screen view"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-[#F5F0E8]/25 bg-[#332820] text-[#F5F0E8] transition-colors hover:bg-[#F5F0E8] hover:text-[#29231F]"
          >
            <X className="h-4 w-4" />
          </button>

          <ResponsiveImg
            srcPath={currentSrc}
            preferFull={true}
            sizes="90vw"
            width={900}
            height={1200}
            alt={productName}
            className="max-h-[88vh] w-auto max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
};
