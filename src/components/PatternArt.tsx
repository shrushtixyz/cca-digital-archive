import type { ArchiveEntry } from "../data/archive";

const heights = ["h-sm", "h-md", "h-lg", "h-wide"] as const;

export function patternHeight(id: string) {
  const n = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return heights[n % heights.length];
}

export function PatternArt({
  entry,
  className = "",
  aspect,
  imageSrc,
}: {
  entry: ArchiveEntry;
  className?: string;
  aspect?: string;
  imageSrc?: string;
}) {
  const src = imageSrc ?? entry.image;
  const style = {
    ["--accent" as string]: entry.accent,
    aspectRatio: aspect,
  };

  if (src) {
    return (
      <div className={`art art-photo ${className}`} style={style}>
        <div className="art-inner">
          <img
            src={src}
            alt=""
            style={!imageSrc && entry.focus ? { objectPosition: entry.focus } : undefined}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`art art-${entry.pattern} ${className}`} style={style}>
      <div className="art-inner">
        {entry.pattern === "sun" && <div className="blob" />}
        {entry.pattern === "grid" && <div className="chip" />}
        {entry.pattern === "wave" && (
          <>
            <div className="wave" />
            <div className="wave" />
            <div className="wave" />
          </>
        )}
        {entry.pattern === "blocks" && (
          <>
            <div className="b" />
            <div className="b" />
            <div className="b" />
            <div className="b" />
          </>
        )}
        {entry.pattern === "orbit" && (
          <>
            <div className="ring" />
            <div className="ring" />
            <div className="dot" />
          </>
        )}
        {entry.pattern === "frame" && <div className="mat" />}
        {entry.pattern === "bloom" && (
          <>
            <div className="petal" />
            <div className="petal" />
            <div className="petal" />
            <div className="petal" />
          </>
        )}
        {entry.pattern === "stripe" && null}
      </div>
    </div>
  );
}
