"use client";

import React from "react";
import "./GlassSurface.css";

export interface GlassSurfaceProps {
  children?: React.ReactNode;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  backgroundOpacity?: number;
  saturation?: number;
  blur?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Lightweight GPU-composited Liquid Glass surface.
 * Uses native backdrop-filter + multi-layer specular sheen & prismatic crystal rim
 * with zero JS animation loops, zero DOM cloning, and zero MutationObserver overhead.
 */
const GlassSurface: React.FC<GlassSurfaceProps> = ({
  children,
  width = "100%",
  height = "100%",
  borderRadius = 24,
  backgroundOpacity = 0.16,
  saturation = 1.85,
  blur = 20,
  className = "",
  style = {},
}) => {
  const containerStyle = {
    ...style,
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    borderRadius: `${borderRadius}px`,
    "--glass-frost": backgroundOpacity,
    "--glass-saturation": saturation,
    "--glass-blur": `${blur}px`,
  } as React.CSSProperties;

  return (
    <div
      className={`glass-surface glass-surface--liquid ${className}`}
      style={containerStyle}
    >
      <span className="glass-surface__sheen" aria-hidden="true" />
      <span className="glass-surface__rim" aria-hidden="true" />
      {children !== undefined && (
        <div className="glass-surface__content">{children}</div>
      )}
    </div>
  );
};

export default GlassSurface;
