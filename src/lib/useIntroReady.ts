"use client";

import { useEffect, useState } from "react";

export function useIntroReady(): boolean {
  const [ready, setReady] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) return;

    // rAF can fire after the intro has already completed (e.g. a tab opened in
    // the background runs timers but not frames). Re-check so the hero is never
    // hidden after the completion event has passed.
    const frame = requestAnimationFrame(() => {
      if (!document.documentElement.classList.contains("intro-seen")) setReady(false);
    });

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
