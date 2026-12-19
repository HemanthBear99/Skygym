import { useState } from "react";
import type { Slot } from "../config/media";
import Plate from "./Plate";
export default function Media({
  id,
  title,
  category,
  theme,
  aspectRatio,
  imageSource,
  videoSource,
  posterSource,
  approved,
  altText,
  objectPosition,
  showLabel,
  className = "",
}: Slot) {
  const [failed, set] = useState(false);
  const props = { style: { objectPosition }, onError: () => set(true) };
  return (
    <div
      className={"art variant" + theme + " " + className}
      style={{ aspectRatio }}
      data-slot={id}
    >
      {approved && !failed && videoSource ? (
        <video
          {...props}
          aria-label={altText}
          controls
          playsInline
          preload="none"
          src={videoSource}
          poster={posterSource || undefined}
        />
      ) : approved && !failed && imageSource ? (
        <img
          {...props}
          src={imageSource}
          loading={id === "hero" ? "eager" : "lazy"}
          alt={altText}
        />
      ) : theme === 0 ? (
        <Plate />
      ) : (
        <div aria-hidden className="print">
          <strong>
            {theme === 3
              ? "0" + (id.slice(-1).match(/\d/) ? id.slice(-1) : "2")
              : theme === 5
                ? "SKY GYM"
                : title}
          </strong>
        </div>
      )}
      {showLabel && (
        <small>
          {category} / {title}
        </small>
      )}
    </div>
  );
}
