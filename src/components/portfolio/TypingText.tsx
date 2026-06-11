import { useEffect, useState } from "react";

export function TypingText({ words, speed = 80, pause = 1500 }: { words: string[]; speed?: number; pause?: number }) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const t = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, sub.length + 1);
          setSub(next);
          if (next === current) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = current.slice(0, sub.length - 1);
          setSub(next);
          if (next === "") {
            setDeleting(false);
            setIndex((i) => i + 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [sub, deleting, index, words, speed, pause]);

  return <span className="caret">{sub}</span>;
}
