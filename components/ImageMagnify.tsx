"use client";

import { useState, type MouseEvent } from "react";

interface ImageMagnifyProps {
  images: string[];
  alt?: string;
  zoomScale?: number;
  className?: string;
}

export default function ImageMagnify({
  images,
  alt = "Product image",
  zoomScale = 2,
  className = "",
}: ImageMagnifyProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  if (!images.length) {
    return null;
  }

  const activeImage = images[selectedImage] ?? images[0];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    setZoomActive(true);
    setZoomPosition({ x, y });
  };

  return (
    <div className={`relative overflow-visible space-y-4 ${className}`.trim()}>
      <div
        className="relative overflow-hidden rounded-2xl border"
        style={{ borderColor: "var(--border)", minHeight: "520px" }}
      >
        <div
          className="relative cursor-zoom-in h-full"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setZoomActive(false)}
        >
          <img
            src={activeImage}
            alt={alt}
            className="h-full w-full object-cover"
          />
          {!zoomActive && (
            <div className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-sm text-white">
              Hover to zoom
            </div>
          )}
        </div>
      </div>

      {zoomActive && (
        <div
          className="pointer-events-none absolute top-0 hidden overflow-hidden rounded-2xl bg-white shadow-2xl xl:block"
          style={{
            right: "-550px",
            zIndex: 50,
            width: "520px",
            height: "520px",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url(${activeImage})`,
              backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${zoomScale * 100}%`,
            }}
          />
        </div>
      )}

      {images.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => {
                setSelectedImage(index);
                setZoomActive(false);
              }}
              className={`relative h-24 w-24 overflow-hidden rounded-lg border-2 transition-all ${
                selectedImage === index ? "border-red-600" : ""
              }`}
              style={{
                borderColor:
                  selectedImage === index ? "var(--primary)" : "var(--border)",
              }}
            >
              <img
                src={image}
                alt={`${alt} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
