import React, { useMemo } from "react";

function seeded(seed) {
  let s = (seed || 42) >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const HOME_STYLES = ["a", "b", "a", "d", "e", "a"];
const HOME_FONTS = ["f1", "f2", "f3", "f4", "f1"];

export default function RansomText({ text = "", className = "", seed = 91 }) {
  const isSubpageMode = className.includes("ransom-target") || className.includes("section-title");

  const renderedWords = useMemo(() => {
    const rnd = seeded(seed);
    const words = String(text).split(" ");

    return words.map((word, wi) => {
      const chars = [...word].map((ch, ci) => {
        if (isSubpageMode) {
          const styleNum = Math.floor(rnd() * 4) + 1;
          const rot = (rnd() * 8 - 4).toFixed(1);
          return (
            <span
              key={ci}
              className={`ransom-char ransom-style-${styleNum}`}
              style={{
                transform: `rotate(${rot}deg)`,
                display: "inline-block",
              }}
            >
              {ch}
            </span>
          );
        } else {
          const style = HOME_STYLES[Math.floor(rnd() * HOME_STYLES.length)];
          const font = HOME_FONTS[Math.floor(rnd() * HOME_FONTS.length)];
          const rot = (rnd() * 8 - 4).toFixed(1);
          return (
            <span
              key={ci}
              className={`c ${style} ${font}`}
              style={{
                transform: `rotate(${rot}deg)`,
                "--r": `${rot}deg`,
              }}
            >
              {ch}
            </span>
          );
        }
      });

      return { word, chars, wi };
    });
  }, [text, seed, isSubpageMode]);

  return (
    <span className={className} aria-label={text}>
      {renderedWords.map(({ chars, wi }, idx) => (
        <React.Fragment key={wi}>
          <span className={isSubpageMode ? "" : "w"} aria-hidden="true" style={{ whiteSpace: "nowrap", display: "inline-block" }}>
            {chars}
          </span>
          {idx < renderedWords.length - 1 && (
            <span className={isSubpageMode ? "ransom-space" : "sp"}> </span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
}
