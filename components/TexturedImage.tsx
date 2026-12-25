"use client";

import { PaperTexture } from "@paper-design/shaders-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type TexturedImageProps = Pick<
  ImageProps,
  | "alt"
  | "className"
  | "fetchPriority"
  | "height"
  | "loading"
  | "sizes"
  | "src"
  | "width"
>;

export function TexturedImage({
  alt,
  className,
  fetchPriority,
  height,
  loading,
  sizes,
  src,
  width,
}: TexturedImageProps) {
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);

  return (
    <span className={`textured-image ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        className="textured-image-source"
        onLoad={(event) => setImageElement(event.currentTarget)}
      />
      {imageElement ? (
        <PaperTexture
          image={imageElement}
          fit="cover"
          speed={0}
          blending={0.22}
          distortion={0}
          roughness={0.24}
          roughnessSize={0.45}
          fiber={0.08}
          fiberSize={0.6}
          folds={0}
          wrinkles={0}
          crumples={0}
          drops={0}
          colorBack="#ffffff00"
          colorPaper="#ffffff"
          colorShadow="#684B3E"
          maxPixelCount={512 * 512}
          className="image-paper-texture"
          aria-hidden="true"
          role="presentation"
        />
      ) : null}
    </span>
  );
}
