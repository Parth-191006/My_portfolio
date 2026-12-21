"use client";

import { useEffect, useState } from "react";

// Splits text into animated characters, but keeps each word together as one
// unit so a word never breaks in the middle when the line wraps on phones.
export default function BlurText({
  text,
  className = "",
  charClassName = "",
  delay = 60,
  startDelay = 80,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  startDelay?: number;
  as?: "span" | "h1" | "h2" | "p" | "div";
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), startDelay);
    return () => window.clearTimeout(id);
  }, [startDelay]);

  let charIndex = 0;
  const nodes = text
    .split(/(\s+)/)
    .filter((token) => token.length > 0)
    .map((token, ti) => {
      if (/^\s+$/.test(token)) {
        const i = charIndex++;
        return (
          <span
            key={`space-${ti}`}
            aria-hidden="true"
            className={`blur-char ${charClassName} ${shown ? "shown" : ""}`}
            style={{ transitionDelay: `${i * delay}ms` }}
          >
            {"\u00A0"}
          </span>
        );
      }
      return (
        <span key={`word-${ti}`} aria-hidden="true" className="inline-flex whitespace-nowrap">
          {Array.from(token).map((ch, ci) => {
            const i = charIndex++;
            return (
              <span
                key={ci}
                aria-hidden="true"
                className={`blur-char ${charClassName} ${shown ? "shown" : ""}`}
                style={{ transitionDelay: `${i * delay}ms` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      );
    });

  return (
    <Tag className={className} aria-label={text}>
      {nodes}
    </Tag>
  );
}
