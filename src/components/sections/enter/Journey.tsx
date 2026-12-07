"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { ByteTrain } from "./ByteTrain";
import { cExample, traceCommand, type Output } from "./bytes";
import { PixelMark, PixelZoom } from "./PixelZoom";
import { kernelPath, ramp, scrollToScene, useEnterTimeline } from "./useEnterTimeline";

type Props = { copy: Dictionary["enter"]; locale: Locale; output: Output; replay: () => void };
const staticQuery = "(prefers-reduced-motion: reduce), (max-height: 620px)";
const getStatic = () => window.matchMedia(staticQuery).matches;
function subscribeStatic(notify: () => void) {
  const media = window.matchMedia(staticQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function Registers({ count, filled = 4 }: { count: number; filled?: number }) {
  return (
    <dl className="enter-registers">
      {[["rax", "1", "write"], ["rdi", "1", "stdout"], ["rsi", "&buf[0]", null], ["rdx", count, null]].map(([reg, value, hint], i) => (
        <div key={reg}><dt>{reg}</dt><dd data-filled={i < filled}>{value}{hint && <small>{hint}</small>}</dd></div>
      ))}
    </dl>
  );
}

function Kernel({ node, count, split, copy }: { node: number; count: number; split: boolean; copy: Props["copy"] }) {
  return (
    <div className="enter-kernel">
      <ol>{kernelPath.map((label, i) => <li key={label} data-lit={i <= node} data-current={i === node}>{label}</li>)}</ol>
      <p><code>write() = {count}</code><span aria-hidden> → </span><strong>{count + Number(split)} {copy.byteUnit}</strong> {copy.received}</p>
    </div>
  );
}

function caption({ copy, output }: Props, scene: number) {
  if (scene === 4 && output.name.toLowerCase() === "root") return copy.root;
  return copy.captions[scene]!.replace("{n}", String(output.count));
}

function byteNote({ output, copy }: Props) {
  return output.multi && copy.multi.replace("{char}", "«" + output.multi.char + "»").replace("{n}", String(output.multi.length));
}

function Verification({ copy, output }: Props) {
  return (
    <details className="enter-verify">
      <summary>{copy.verify}</summary>
      <div className="enter-source" tabIndex={0}>
        <p>{copy.verifyHint.replace("{name}", () => output.name)}</p>
        <pre><code>{cExample}</code></pre>
        <pre><code>{traceCommand}</code></pre>
        <p><code>{`write(1, …, ${output.count}) = ${output.count}`}</code></p>
      </div>
    </details>
  );
}

function Outro({ props, progress }: { props: Props; progress?: MotionValue<number> }) {
  return (
    <div className="enter-outro">
      {props.output.name.toLowerCase() === "gooma" && <PixelMark progress={progress} />}
      <div className="enter-actions">
        <Link href={`/${props.locale}/products/ico-it-academy`} className="enter-primary">{props.copy.academy} <span aria-hidden>↗</span></Link>
        <button type="button" onClick={props.replay}>{props.copy.replay} <span aria-hidden>↺</span></button>
      </div>
      <Verification {...props} />
    </div>
  );
}

function StaticJourney(props: Props) {
  const { copy, output } = props;
  const start = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    start.current?.focus({ preventScroll: true });
    start.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
  return (
    <div className="enter-static">
      <div className="enter-static-tools"><a href="#products" className="enter-skip">{copy.skip} ↘</a></div>
      {copy.sceneNames.map((name, i) => (
        <article key={name} className="wrap" data-kernel={i === 4 || i === 5}>
          <h3 ref={i === 0 ? start : undefined} tabIndex={i === 0 ? -1 : undefined}>{i === 7 ? copy.captions[7] : name}</h3>
          {i !== 7 && <p>{caption(props, i)}</p>}
          {i === 0 && <code>$ ./salom<br />{copy.prompt}: {output.name}</code>}
          {i === 1 && <pre><code>{'printf("Salom, %s\\n", ism);'}</code></pre>}
          {i === 2 && <><code className="enter-static-bytes">{output.cells.map((b) => b.hex).join(" ")}</code><p>{output.count} {copy.byteUnit}. {byteNote(props)}</p></>}
          {i === 3 && <><Registers count={output.count} /><code>syscall</code></>}
          {i === 4 && <code>ring 3 → ring 0</code>}
          {i === 5 && <><Kernel node={4} count={output.count} split copy={copy} /><code>0A → 0D 0A</code></>}
          {i === 6 && <strong className="enter-static-greeting" dir="auto">Salom, {output.name}</strong>}
          {i === 7 && <Outro props={props} />}
        </article>
      ))}
    </div>
  );
}

function AnimatedJourney(props: Props) {
  const { copy, output } = props;
  const { track, progress, scene, node, inverse, split, filled } = useEnterTimeline();
  const slot = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const clipPath = useTransform(progress, (p) => {
    const radius = ramp(p, 0.48, 0.547) * (1 - ramp(p, 0.743, 0.774));
    return `circle(${150 * radius ** 2}% at 50% 50%)`;
  });
  const ruler = useTransform(progress, [0, 0.48, 0.55, 0.74, 0.78, 1], ["8%", "35%", "65%", "92%", "30%", "8%"]);
  const codeOpacity = useTransform(progress, [0.068, 0.09, 0.185, 0.209], [0, 1, 1, 0]);
  const specifier = useTransform(progress, [0.105, 0.15], [1, 0]);
  const press = useTransform(progress, [0.42, 0.438, 0.455], [1, 0.86, 1]);
  const greeting = useTransform(progress, [0.845, 0.879, 0.897, 0.907], [0, 1, 1, 0]);
  const go = (i: number) => { if (track.current) scrollToScene(track.current, i); };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      stage.current?.focus({ preventScroll: true });
      if (track.current) scrollToScene(track.current, 1);
    });
    return () => cancelAnimationFrame(frame);
  }, [track]);

  return (
    <div className="enter-track" ref={track}>
      <div className="enter-stage" ref={stage} tabIndex={-1} data-inverse={inverse} data-scene={scene}>
        <motion.div aria-hidden className="enter-invert" style={{ clipPath }} />
        <div className="wrap enter-frame">
          <div className="enter-mast">
            <span className="enter-kicker"><b>03</b><i />{copy.label}</span>
            <a href="#products" className="enter-skip">{copy.skip} <span aria-hidden>↘</span></a>
          </div>
          <div className="enter-instrument">
            <aside className="enter-ruler" aria-hidden="true">
              <span>ring 3</span><div><motion.i style={{ y: ruler }} /><motion.i style={{ x: ruler }} /></div><span>ring 0</span>
            </aside>
            <div className="enter-readout">
              <div className="enter-heading" aria-live="polite" aria-atomic="true">
                <h3>{scene === 7 ? copy.captions[7] : copy.sceneNames[scene]}</h3>
                {scene !== 7 && <p>{caption(props, scene)}</p>}
              </div>
              <div className="enter-visual">
                <motion.code aria-hidden={scene !== 1} className="enter-code" style={{ opacity: codeOpacity }}>
                  {'printf("Salom, '}<span ref={slot} className="enter-slot" style={{ minWidth: Math.max(2, Array.from(output.name).length) + "ch" }}>
                    <motion.span style={{ opacity: specifier }}>%s</motion.span></span>{'\\n", ism);'}
                </motion.code>
                {scene === 0 && <code className="enter-command">$ ./salom<br />{copy.prompt}: {output.name}</code>}
                {scene === 2 && <div className="enter-buffer"><code>stdout</code><strong>{output.count} {copy.byteUnit}</strong>{byteNote(props) && <small>{byteNote(props)}</small>}<span className="sr-only">{output.cells.map((cell) => cell.hex).join(" ")}</span></div>}
                {scene === 3 && <div className="enter-syscall"><Registers count={output.count} filled={filled} /><motion.code style={{ scale: press }}>syscall ↓</motion.code></div>}
                {scene === 4 && <div className="enter-boundary"><code>ring 3</code><hr /><code>ring 0</code></div>}
                {scene === 5 && <Kernel node={node} count={output.count} split={split} copy={copy} />}
                <ByteTrain output={output} progress={progress} slot={slot} />
                {scene === 6 && <><PixelZoom progress={progress} /><motion.strong className="enter-greeting" style={{ opacity: greeting }}>Salom, <bdi>{output.name}</bdi></motion.strong></>}
                {scene === 7 && <Outro props={props} progress={progress} />}
              </div>
              <div className="enter-controls">
                <span aria-label={copy.sceneNames[scene]}>{String(scene + 1).padStart(2, "0")} / 08</span>
                <div className="enter-meter" aria-hidden><motion.i style={{ scaleX: progress }} /></div>
                <button type="button" aria-label={copy.previous} disabled={scene === 0} onClick={() => go(scene - 1)}>←</button>
                <button type="button" aria-label={copy.next} disabled={scene === 7} onClick={() => go(scene + 1)}>→</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Journey(props: Props) {
  const plain = useSyncExternalStore(subscribeStatic, getStatic, () => true);
  return plain ? <StaticJourney {...props} /> : <AnimatedJourney {...props} />;
}
