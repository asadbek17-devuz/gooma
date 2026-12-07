"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { buildOutput, limitName, type Output } from "./bytes";
import "./enter.css";

const Journey = dynamic(() => import("./Journey"));

export function EnterSection({ copy, locale }: { copy: Dictionary["enter"]; locale: Locale }) {
  const [draft, setDraft] = useState("");
  const [run, setRun] = useState<{ output: Output; id: number } | null>(null);
  const intro = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function start(event: FormEvent) {
    event.preventDefault();
    const output = buildOutput(draft);
    setDraft(output.name);
    input.current?.blur();
    setRun((last) => ({ output, id: (last?.id ?? 0) + 1 }));
  }

  function replay() {
    setRun(null);
    input.current?.focus({ preventScroll: true });
    input.current?.select();
    intro.current?.scrollIntoView({ behavior: "instant" });
  }

  return (
    <section id="depth" aria-labelledby="depth-title">
      <div ref={intro} className="enter-intro wrap">
        <div className="enter-mast">
          <span className="enter-kicker"><b>03</b><i />{copy.label}</span>
          <a className="enter-skip" href="#products">{copy.skip} <span aria-hidden>↘</span></a>
        </div>
        <div className="enter-cover">
          <div>
            <h2 id="depth-title" className="display enter-title">{copy.title}</h2>
            <p className="enter-intro-copy">{copy.intro}</p>
          </div>
          <form className="enter-terminal" onSubmit={start}>
            <div className="enter-terminal-bar"><span><i />{copy.sceneNames[0]}</span><code>stdin · UTF-8</code></div>
            <div className="enter-prompt">
              <code><span>$</span> ./salom</code>
              <label htmlFor="enter-name">{copy.prompt}</label>
              <div className="enter-entry">
                <input id="enter-name" ref={input} value={draft} onChange={(event) => setDraft(limitName(event.target.value))}
                  placeholder="Aziz" autoComplete="off" spellCheck={false} dir="auto" enterKeyHint="go" />
                <i aria-hidden="true" />
              </div>
            </div>
            <div className="enter-terminal-foot">
              <span>Linux · x86-64</span>
              <button type="submit" className="enter-key">Enter <span aria-hidden>↵</span></button>
            </div>
          </form>
        </div>
      </div>
      {run && <Journey key={run.id} output={run.output} copy={copy} locale={locale} replay={replay} />}
    </section>
  );
}
