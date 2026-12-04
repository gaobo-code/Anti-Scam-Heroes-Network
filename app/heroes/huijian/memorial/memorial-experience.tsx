"use client";

import { type FormEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { startMemorialMusic } from "./memorial-music";
import { flowers, type FlowerId } from "./flowers";
import { initializeFlowerBed, offerFlower } from "./flower-bed";
import { loadMemorialFlowers, recordMemorialOffering } from "./actions";
import { hasMinimumTributeLength, minimumTributeLength } from "./tribute-length";

const Memorial3D = dynamic(() => import("./memorial-3d"), {
  ssr: false,
  loading: () => <div className="webgl-memorial" aria-hidden="true" />,
});

type RitualState = "idle" | "approach" | "tribute" | "bow" | "place" | "complete";

function MemorialLoading() {
  return (
    <div className="webgl-loading" role="status">
      <span className="webgl-loading-spinner" aria-hidden="true" />
      <span className="webgl-loading-label">正在加载祭奠园</span>
    </div>
  );
}

export default function MemorialExperience() {
  const [flowers, setFlowers] = useState<FlowerId[] | "error" | null>(null);
  const [sceneStatus, setSceneStatus] = useState<"ready" | "error" | null>(null);
  const [attempt, setAttempt] = useState(0);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-memorial-active", "");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    function restoreFromBrowserCache(event: PageTransitionEvent) {
      if (!event.persisted) return;
      setFlowers(null);
      setSceneStatus(null);
      setAttempt((current) => current + 1);
    }

    window.addEventListener("pageshow", restoreFromBrowserCache);
    return () => {
      root.removeAttribute("data-memorial-active");
      window.removeEventListener("pageshow", restoreFromBrowserCache);
      // Activity keeps this component mounted when the route is hidden.
      setFlowers(null);
      setSceneStatus(null);
    };
  }, []);

  useEffect(() => {
    let active = true;
    void loadMemorialFlowers().then(
      (recentFlowers) => { if (active) setFlowers(recentFlowers); },
      () => { if (active) setFlowers("error"); },
    );
    return () => { active = false; };
  }, [attempt]);

  if (flowers === "error" || sceneStatus === "error") {
    return (
      <div className="memorial-world memorial-world-3d">
        <div className="webgl-fallback" />
        <div className="ritual-panel">
          <p className="ritual-status" role="alert">{flowers === "error" ? "鲜花加载失败" : "三维场景加载失败"}</p>
          <button className="ceremony-button" type="button" onClick={() => {
            setFlowers(null);
            setSceneStatus(null);
            setAttempt((current) => current + 1);
          }}>重试</button>
        </div>
      </div>
    );
  }

  return (
    <>
      {sceneStatus === null && <MemorialLoading />}
      {flowers === null ? (
        <div className="memorial-world memorial-world-3d"><div className="webgl-fallback" /></div>
      ) : <MemorialVisit initialFlowers={flowers} onSceneStatus={setSceneStatus} />}
    </>
  );
}

function MemorialVisit({ initialFlowers, onSceneStatus }: {
  initialFlowers: FlowerId[];
  onSceneStatus: (status: "ready" | "error") => void;
}) {
  const [selected, setSelected] = useState<FlowerId>("chrysanthemum");
  const [bed, setBed] = useState(() => initializeFlowerBed(initialFlowers));
  const { offerings, nextSlot, revision } = bed;
  const [ritual, setRitual] = useState<RitualState>("idle");
  const [musicOn, setMusicOn] = useState(true);
  const [tribute, setTribute] = useState("");
  const tributeIsLongEnough = hasMinimumTributeLength(tribute);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [ceremonyTribute, setCeremonyTribute] = useState("");
  const [visibleTribute, setVisibleTribute] = useState("");
  const ritualTimers = useRef<number[]>([]);
  const tributeDialog = useRef<HTMLDialogElement>(null);
  const composingTribute = useRef(false);
  const stopMusic = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const dialog = tributeDialog.current;
    const page = dialog?.closest<HTMLElement>(".memorial-page");
    const pathname = window.location.pathname;
    const timers = ritualTimers.current;
    function clearTimers() {
      timers.forEach(window.clearTimeout);
      timers.length = 0;
    }

    function cancelRitual() {
      clearTimers();
      setRitual("idle");
    }

    function cancelOnLinkNavigation(event: MouseEvent) {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target || target.hasAttribute("download") || (target.target && target.target !== "_self")) return;
      if (target.origin !== window.location.origin || target.pathname !== pathname) cancelRitual();
    }

    function cancelOnHistoryNavigation() {
      if (window.location.pathname !== pathname) cancelRitual();
    }

    // A Next.js link may start navigating before the current route is hidden.
    page?.addEventListener("click", cancelOnLinkNavigation, true);
    window.addEventListener("popstate", cancelOnHistoryNavigation);
    window.addEventListener("pagehide", cancelRitual);
    return () => {
      page?.removeEventListener("click", cancelOnLinkNavigation, true);
      window.removeEventListener("popstate", cancelOnHistoryNavigation);
      window.removeEventListener("pagehide", cancelRitual);
      clearTimers();
      if (dialog?.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    const updateViewport = () => {
      document.documentElement.style.setProperty("--memorial-viewport-height", `${viewport?.height ?? window.innerHeight}px`);
      document.documentElement.style.setProperty("--memorial-viewport-top", `${viewport?.offsetTop ?? 0}px`);
    };
    updateViewport();
    viewport?.addEventListener("resize", updateViewport);
    viewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    return () => {
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
      document.documentElement.style.removeProperty("--memorial-viewport-height");
      document.documentElement.style.removeProperty("--memorial-viewport-top");
    };
  }, []);

  useEffect(() => {
    stopMusic.current = startMemorialMusic();
    return () => {
      stopMusic.current?.();
      stopMusic.current = null;
    };
  }, []);

  function toggleMusic() {
    if (stopMusic.current) {
      stopMusic.current();
      stopMusic.current = null;
      setMusicOn(false);
    } else {
      stopMusic.current = startMemorialMusic();
      setMusicOn(true);
    }
  }

  function submitOffering(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dialog = tributeDialog.current;
    const text = tribute.trim();
    if (!dialog?.open || composingTribute.current || saving || ritual !== "idle" || !tributeIsLongEnough) return;

    dialog.close();
    event.currentTarget.reset();
    setSaveError("");
    beginRitual(selected, text);
  }

  async function saveCompletedOffering(flower: FlowerId, text: string) {
    setSaving(true);
    try {
      const error = await recordMemorialOffering(flower, text);
      if (error) setSaveError(error);
    } catch {
      setSaveError("祭奠记录保存失败，请重试。");
    } finally {
      setSaving(false);
    }
  }

  function beginRitual(flower: FlowerId, text: string) {
    const characters = Array.from(text);
    setCeremonyTribute(text);
    setVisibleTribute("");
    setTribute("");
    setRitual("approach");
    ritualTimers.current.forEach(window.clearTimeout);
    ritualTimers.current.length = 0;
    const schedule = (callback: () => void, delay: number) => {
      ritualTimers.current.push(window.setTimeout(callback, delay));
    };
    // Reach the memorial, express the tribute, then bow and offer flowers.
    schedule(() => setRitual("tribute"), 5000);
    characters.forEach((_, index) => {
      schedule(() => setVisibleTribute(characters.slice(0, index + 1).join("")), 5000 + (index + 1) * 250);
    });
    const bowAt = 5000 + characters.length * 250 + 1200;
    schedule(() => setRitual("bow"), bowAt);
    schedule(() => setRitual("place"), bowAt + 1800);
    schedule(() => {
      setBed((current) => offerFlower(current, flower));
      setRitual("complete");
      void saveCompletedOffering(flower, text);
    }, bowAt + 3100);
    schedule(() => setRitual("idle"), bowAt + 7300);
  }
  const ritualText = { idle: "选择鲜花，开始祭奠", approach: "缓步上前……", tribute: "悼词播放中……", bow: "静默鞠躬……", place: "敬献鲜花……", complete: "祭奠完成 · 愿英雄安息" }[ritual];

  return <section className={`memorial-world memorial-world-3d ritual-${ritual}`}>
    <Memorial3D ritual={ritual} selected={selected} offerings={offerings} nextSlot={nextSlot} revision={revision} onSceneStatus={onSceneStatus} />
    <header className="world-heading"><h1>山河为证，英名长存</h1></header>
    <button className={`music-toggle ${musicOn ? "playing" : ""}`} type="button" onClick={toggleMusic} aria-label={musicOn ? "关闭音乐" : "开启音乐"} aria-pressed={musicOn}><span className="music-bars" aria-hidden="true"><i /><i /><i /></span><span className="music-label-desktop">{musicOn ? "关闭音乐" : "开启音乐"}</span><span className="music-label-mobile"><svg className="music-speaker" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{musicOn ? <><path d="M15 8a6 6 0 0 1 0 8" /><path d="M18 5a10 10 0 0 1 0 14" /></> : <path d="m16 9 5 6m0-6-5 6" />}</svg>{musicOn ? "音乐" : "静音"}</span></button>
    {(ritual === "tribute" || ritual === "bow" || ritual === "place") && <blockquote className="ceremony-tribute" aria-label={ceremonyTribute}><p aria-hidden="true">{visibleTribute || "\u00a0"}</p></blockquote>}
    <div className="world-stage-spacer" aria-label={`徽剑三维山水纪念园，碑前已有 ${offerings.length} 束鲜花`} />
    <aside className="ritual-panel" aria-label="献花祭奠">
    <div className="ritual-status" role="status" aria-live="polite"><span>{saveError ? "!" : ritual === "complete" ? "✓" : "·"}</span>{saveError || ritualText}</div>
    <div className="world-controls">
      <div className="world-flower-options" role="radiogroup" aria-label="选择祭奠鲜花">{flowers.map((item) => <button key={item.id} type="button" role="radio" aria-checked={selected === item.id} className={selected === item.id ? "selected" : ""} onClick={() => setSelected(item.id)} disabled={ritual !== "idle" && ritual !== "complete"}><span className={`world-flower-icon flower-${item.id}`} style={{ color: `#${item.color.toString(16).padStart(6, "0")}` }}>{item.icon}</span><span><strong>{item.name}</strong><small>{item.meaning}</small></span></button>)}</div>
      <button className="ceremony-button" type="button" onClick={() => { const dialog = tributeDialog.current; if (!dialog) return; dialog.showModal(); dialog.focus({ preventScroll: true }); }} disabled={saving || ritual !== "idle"}><strong>{ritual === "idle" ? (saving ? "正在保存…" : "开始祭奠") : ritual === "complete" ? "祭奠完成" : "仪式进行中"}</strong></button>
    </div>
    </aside>
    <dialog className="tribute-dialog" ref={tributeDialog} aria-labelledby="tribute-title" tabIndex={-1}>
      <form className="tribute-editor" onSubmit={submitOffering}>
        <button className="tribute-close" type="button" onClick={() => tributeDialog.current?.close()} aria-label="关闭悼词窗口">×</button><div className="tribute-ornament" aria-hidden="true">✧</div><p className="tribute-eyebrow">一笺追思 · 寄予山河</p><h2 id="tribute-title">写下悼词</h2><p className="tribute-subtitle tribute-desktop-detail">把未尽的话，轻轻留在这里。</p>
        <label className="tribute-input" htmlFor="memorial-tribute">
          <span className="tribute-input-heading"><span>悼词（至少 {minimumTributeLength} 字）</span><small>{tribute.length}/40</small></span>
          
          <textarea
            id="memorial-tribute"
            aria-label={`悼词（${minimumTributeLength}–40 字）`}
            onCompositionStart={() => { composingTribute.current = true; }}
            onCompositionEnd={(event) => {
              composingTribute.current = false;
              setTribute(event.currentTarget.value);
            }}
            onChange={(event) => {
              if (!composingTribute.current) setTribute(event.currentTarget.value);
            }}
            maxLength={40}
            required
            rows={3}
            placeholder="英名长存，山河铭记。"
          />
          <small className="tribute-desktop-detail">{tribute.length}/40 · 祭奠时将展示悼词</small>
        </label>
        <button className="tribute-done" type="submit" disabled={!tributeIsLongEnough || ritual !== "idle"}>献花祭奠 <span aria-hidden="true">→</span></button>
      </form>
    </dialog>
  </section>;
}









