"use client";

import { useEffect, useState } from "react";

export function useIntroReady(): boolean {
  const [ready, setReady] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) return;

    const frame = requestAnimationFrame(() => setReady(false));

    function onComplete() {
      setReady(true);
    }

    window.addEventListener("gooma:intro-complete", onComplete);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("gooma:intro-complete", onComplete);
    };
  }, []);

  return ready;
}
