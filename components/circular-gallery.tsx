"use client";

import React, { useState, useEffect, useRef, useCallback, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  common: string;
  binomial: string;
  photo: {
    url: string;
    text: string;
    pos?: string;
    by: string;
  };
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  radius?: number;
  autoRotateSpeed?: number;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  (
    {
      items,
      className,
      radius = 600,
      autoRotateSpeed = 0.035,
      ...props
    },
    ref
  ) => {
    const [rotation, setRotation] = useState(0);

    const rotationRef = useRef(0);
    const animationFrameRef = useRef<number | null>(null);

    const setRotationValue = useCallback((value: number) => {
      rotationRef.current = value;
      setRotation(value);
    }, []);

    useEffect(() => {
      const autoRotate = () => {
        setRotationValue(rotationRef.current + autoRotateSpeed);
        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      animationFrameRef.current = requestAnimationFrame(autoRotate);
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, [autoRotateSpeed, setRotationValue]);

    const anglePerItem = 360 / items.length;

    return (
      <div
        ref={ref}
        role="region"
        aria-label="Circular 3D Gallery — auto-rotating project showcase"
        className={cn(
          "relative w-full h-full overflow-hidden select-none pointer-events-none flex items-center justify-center",
          className
        )}
        style={{ perspective: "2000px", perspectiveOrigin: "50% 50%" }}
        {...props}
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              transform: `rotateY(${rotation}deg)`,
              transformOrigin: "center center",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {items.map((item, i) => {
              const itemAngle = i * anglePerItem;
              const totalRotation = rotation % 360;
              const relativeAngle = (itemAngle + totalRotation + 360) % 360;
              const normalizedAngle = Math.abs(
                relativeAngle > 180 ? 360 - relativeAngle : relativeAngle
              );
              const opacity = Math.max(0.3, 1 - normalizedAngle / 180);

              return (
                <div
                  key={`${item.photo.url}-${i}`}
                  role="group"
                  aria-label={item.common}
                  className="absolute pointer-events-none"
                  style={{
                    left: 0,
                    top: 0,
                    transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                    transformStyle: "preserve-3d",
                    opacity,
                    transition: "opacity 0.3s linear",
                  }}
                >
                  <div className="relative w-[220px] h-[300px] sm:w-[260px] sm:h-[350px] lg:w-[300px] lg:h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-2xl overflow-hidden border border-border bg-card/70 dark:bg-card/30 backdrop-blur-lg">
                    <img
                      src={item.photo.url}
                      alt={item.photo.text}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ objectPosition: item.photo.pos || "center" }}
                    />
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                      <h2 className="text-lg sm:text-xl font-bold">{item.common}</h2>
                      <em className="text-sm italic opacity-80">{item.binomial}</em>
                      <p className="text-xs mt-2 opacity-70">Photo by: {item.photo.by}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = "CircularGallery";

export { CircularGallery };
