"use client";

import { type FormEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLegacyZhihuKeyboard } from "@/lib/use-legacy-zhihu-keyboard";
import { startMemorialMusic } from "./memorial-music";
import { flowers, type FlowerId } from "./flowers";
import { initializeFlowerBed, offerFlower } from "./flower-bed";
import { loadMemorialFlowers, recordMemorialOffering } from "./actions";
import { hasMinimumTributeLength, minimumTributeLength } from "./tribute-length";

const Memorial3D = dynamic(() => import("./memorial-3d"), {
  ssr: false,
  loading: () => <div className={`
    webgl-memorial absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(#8ba9af,#d8d3b8)] max-xl:relative
    max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-1 max-xl:h-full max-xl:min-h-0 max-xl:w-full
    [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full [&_canvas]:cursor-default xl:[&_canvas]:cursor-grab
    xl:[&_canvas:active]:cursor-grabbing
  `} aria-hidden="true" />,
});

type RitualState = "idle" | "approach" | "tribute" | "bow" | "place" | "complete";

function MemorialLoading() {
  return (
    <div className={`webgl-loading pointer-events-none fixed inset-0 z-19 grid place-items-center`} role="status">
      <span className={`
        webgl-loading-spinner size-11.5 rounded-full border border-white/35 border-t-white
        motion-safe:animate-[webgl-spin_1.2s_linear_infinite]
      `} aria-hidden="true" />
      <span className={`
        webgl-loading-label absolute inset-x-4 top-[calc(50%_+_34px)] text-center text-[14px] tracking-[.08em]
        text-white [text-shadow:0_1px_4px_#142b25]
      `}>正在加载祭奠园</span>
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
      <div className={`
        memorial-world memorial-world-3d relative isolate min-h-screen overflow-hidden px-9 pt-[118px] pb-[42px]
        max-xl:grid max-xl:h-full max-xl:min-h-0 max-xl:grid-rows-[minmax(0,1fr)_max-content] max-xl:p-0 bg-[#93adb0]
      `}>
        <div className={`
          webgl-fallback absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(#8ba9af,#d8d3b8)] max-xl:relative
          max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-1 max-xl:h-full max-xl:min-h-0 max-xl:w-full
        `} />
        <div className={`
          ritual-panel absolute top-55 right-6 z-9 grid w-[270px] grid-rows-[44px_auto] gap-3 max-xl:relative
          max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-2 max-xl:w-full max-xl:min-w-0 max-xl:shrink-0
          max-xl:self-end max-xl:grid-rows-[24px_auto] max-xl:gap-0.5
          max-xl:bg-[linear-gradient(180deg,rgba(17,37,31,.9),#11251f_30%)] max-xl:px-2 max-xl:pt-1
          max-xl:pb-[calc(6px_+_env(safe-area-inset-bottom))]
        `}>
          <p className={`
            ritual-status static z-8 m-0 box-border flex h-11 w-full min-w-0 items-center justify-center rounded-full
            border border-white/25 bg-[rgba(7,27,20,.68)] px-2.5 py-1.5 text-center font-[SimSun,serif] text-[13px]
            leading-[1.5] tracking-[.12em] text-white backdrop-blur-[10px] max-xl:h-6 max-xl:border-0 max-xl:bg-transparent
            max-xl:px-1.5 max-xl:py-0.5 max-xl:text-[11px] max-xl:tracking-[.04em] max-xl:backdrop-filter-none
            [&_span]:mr-2.5 [&_span]:shrink-0 [&_span]:text-[#f1cf71]
          `} role="alert">{flowers === "error" ? "鲜花加载失败" : "三维场景加载失败"}</p>
          <button className={`
            ceremony-button flex min-h-15 cursor-pointer flex-col items-center justify-center gap-[7px] border-0
            bg-[#f3d47f] px-5 py-2.5 text-[#183129] max-xl:min-h-13.5 max-xl:p-1.5 [&:hover:not(:disabled)]:bg-[#fff0b8]
            disabled:cursor-wait disabled:opacity-80 [&_strong]:font-[SimSun,serif] [&_strong]:text-[18px]
            [&_strong]:tracking-[.15em] max-xl:[&_strong]:text-[14px] max-xl:[&_strong]:tracking-normal [&_span]:text-[9px]
            [&_span]:tracking-[.14em]
          `} type="button" onClick={() => {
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
        <div className={`
          memorial-world memorial-world-3d relative isolate min-h-screen overflow-hidden px-9 pt-[118px] pb-[42px]
          max-xl:grid max-xl:h-full max-xl:min-h-0 max-xl:grid-rows-[minmax(0,1fr)_max-content] max-xl:p-0 bg-[#93adb0]
        `}><div className={`
          webgl-fallback absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(#8ba9af,#d8d3b8)] max-xl:relative
          max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-1 max-xl:h-full max-xl:min-h-0 max-xl:w-full
        `} /></div>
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
  useLegacyZhihuKeyboard(tributeDialog);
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
      const root = document.documentElement;
      const height = viewport?.height ?? window.innerHeight;
      root.style.setProperty("--memorial-viewport-height", `${height}px`);
      root.style.setProperty("--memorial-viewport-top", `${viewport?.offsetTop ?? 0}px`);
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
    const dialog = tributeDialog.current;
    if (!dialog) return;

    const input = dialog.querySelector("textarea");
    let previousTouch: Touch | undefined;
    let touchStartedInDialog = false;

    const keepTouchInsideDialog = (event: TouchEvent) => {
      if (!dialog.open) return;

      const touch = event.touches[0];
      const lastTouch = previousTouch;
      previousTouch = touch;

      if (touchStartedInDialog && event.touches.length === 1 && lastTouch && touch) {
        const deltaY = lastTouch.clientY - touch.clientY;
        if (Math.abs(deltaY) > Math.abs(lastTouch.clientX - touch.clientX)) {
          const scrollAreas = event.target === input ? [input, dialog] : [dialog];
          const canScroll = scrollAreas.some((area) => area && (deltaY < 0
            ? area.scrollTop > 0
            : area.scrollTop + area.clientHeight < area.scrollHeight - 1));
          if (canScroll) return;
        }
      }

      if (event.cancelable) event.preventDefault();
    };

    const startTouch = (event: TouchEvent) => {
      if (!dialog.open) return;

      const touch = event.touches[0];
      previousTouch = touch;
      // A touch on the native backdrop can also report the dialog as its target.
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      touchStartedInDialog = Boolean(touch && event.target instanceof Node && dialog.contains(event.target) &&
        touch.clientX >= left && touch.clientX <= right && touch.clientY >= top && touch.clientY <= bottom);
      document.addEventListener("touchmove", keepTouchInsideDialog, { capture: true, passive: false });
    };

    const stopTouch = () => {
      document.removeEventListener("touchmove", keepTouchInsideDialog, true);
    };
    document.addEventListener("touchstart", startTouch, { capture: true, passive: true });
    dialog.addEventListener("close", stopTouch);
    return () => {
      document.removeEventListener("touchstart", startTouch, true);
      dialog.removeEventListener("close", stopTouch);
      stopTouch();
    };
  }, []);

  useEffect(() => {
    stopMusic.current = startMemorialMusic();
    return () => {
      stopMusic.current?.();
      stopMusic.current = null;
    };
  }, []);

  function openTributeDialog() {
    const dialog = tributeDialog.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    // Focus inside the initiating tap so mobile browsers can open the keyboard.
    dialog.querySelector("textarea")?.focus({ preventScroll: true });
  }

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

  return <section className={`
    memorial-world memorial-world-3d relative isolate min-h-screen overflow-hidden px-9 pt-[118px] pb-[42px]
    max-xl:grid max-xl:h-full max-xl:min-h-0 max-xl:grid-rows-[minmax(0,1fr)_max-content] max-xl:p-0 bg-[#93adb0]
    ritual-${ritual}`}>
    <Memorial3D ritual={ritual} selected={selected} offerings={offerings} nextSlot={nextSlot} revision={revision} onSceneStatus={onSceneStatus} />
    <header className={`
      world-heading pointer-events-none absolute top-33 left-1/2 z-7 mx-auto w-[min(680px,calc(100%_-_96px))]
      -translate-x-1/2 text-center text-white [text-shadow:0_2px_18px_#0009] max-xl:hidden [&_h1]:m-0
      [&_h1]:font-[SimSun,serif] [&_h1]:text-[clamp(28px,3vw,42px)] [&_h1]:leading-[1.4] [&_h1]:font-semibold
      [&_h1]:tracking-[.16em] [&_h1]:text-balance
    `}><h1>山河为证，英名长存</h1></header>
    <button className={`
      music-toggle absolute top-28 right-[max(36px,calc((100vw_-_1320px)/2))] z-10 flex cursor-pointer items-center
      gap-2.5 rounded-full border border-white/35 bg-[rgba(11,35,29,.52)] px-[15px] py-2.5 text-[11px]
      tracking-[.1em] text-white backdrop-blur-[10px] xl:hover:bg-[rgba(228,75,56,.82)]
      xl:[&.playing]:bg-[rgba(228,75,56,.82)] max-xl:top-22.5 max-xl:right-3.5 max-xl:min-h-8 max-xl:gap-0
      max-xl:rounded-[6px] max-xl:border-[rgba(255,231,218,.35)] max-xl:bg-[#b9473d] max-xl:px-[9px] max-xl:py-1.5
      max-xl:tracking-[.04em] max-xl:text-[#fff8f0] max-xl:backdrop-blur-[12px]
      max-xl:[transition:background_.2s,border-color_.2s,color_.2s] max-xl:focus-visible:outline-2
      max-xl:focus-visible:outline-[#eed8a1] max-xl:focus-visible:outline-offset-3
      [&.playing_.music-bars_i]:animate-[music-bar_.7s_ease-in-out_infinite_alternate]
      [&.playing_.music-bars_i:nth-child(2)]:h-3 [&.playing_.music-bars_i:nth-child(2)]:[animation-delay:-.22s]
      [&.playing_.music-bars_i:nth-child(3)]:h-2 [&.playing_.music-bars_i:nth-child(3)]:[animation-delay:-.44s] ${musicOn ? "playing" : ""}`} type="button" onClick={toggleMusic} aria-label={musicOn ? "关闭音乐" : "开启音乐"} aria-pressed={musicOn}><span className={`music-bars flex h-[13px] items-end gap-0.5 max-xl:hidden [&_i]:h-[5px] [&_i]:w-0.5 [&_i]:bg-current`} aria-hidden="true"><i /><i /><i /></span><span className={`music-label-desktop max-xl:hidden`}>{musicOn ? "关闭音乐" : "开启音乐"}</span><span className={`music-label-mobile hidden items-center gap-[5px] max-xl:flex`}><svg className={`music-speaker size-[15px] shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{musicOn ? <><path d="M15 8a6 6 0 0 1 0 8" /><path d="M18 5a10 10 0 0 1 0 14" /></> : <path d="m16 9 5 6m0-6-5 6" />}</svg>{musicOn ? "音乐" : "静音"}</span></button>
    {(ritual === "tribute" || ritual === "bow" || ritual === "place") && <blockquote className={`
      ceremony-tribute pointer-events-none absolute bottom-[14%] left-1/2 z-8 m-0 box-border
      w-[min(600px,calc(100%_-_64px))] -translate-x-1/2 rounded-xl border border-[#dec58c40]
      bg-[linear-gradient(135deg,rgba(33,53,43,.92),rgba(12,31,24,.88))] px-5.5 py-3.5 text-center text-[#fff5df]
      shadow-[0_12px_40px_#0002] max-xl:relative max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-1 max-xl:mb-6
      max-xl:max-h-[40%] max-xl:w-[calc(100%_-_32px)] max-xl:max-w-150 max-xl:translate-none max-xl:self-end
      max-xl:justify-self-center max-xl:overflow-auto max-xl:px-4 max-xl:py-3 [&_p]:m-0 [&_p]:font-[SimSun,serif]
      [&_p]:text-[18px] [&_p]:leading-[1.8] [&_p]:tracking-[.08em] [&_p]:whitespace-pre-wrap [&_p]:text-[#f5ecda]
      [&_p]:[overflow-wrap:anywhere] max-xl:[&_p]:text-[15px] max-xl:[&_p]:leading-[1.6]
    `} aria-label={ceremonyTribute}><p aria-hidden="true">{visibleTribute || "\u00a0"}</p></blockquote>}
    <div className={`world-stage-spacer pointer-events-none relative z-1 h-[515px] w-full max-xl:hidden`} aria-label={`徽剑三维山水纪念园，碑前已有 ${offerings.length} 束鲜花`} />
    <aside className={`
      ritual-panel absolute top-55 right-6 z-9 grid w-[270px] grid-rows-[44px_auto] gap-3 max-xl:relative
      max-xl:inset-auto max-xl:col-start-1 max-xl:row-start-2 max-xl:w-full max-xl:min-w-0 max-xl:shrink-0
      max-xl:self-end max-xl:grid-rows-[24px_auto] max-xl:gap-0.5
      max-xl:bg-[linear-gradient(180deg,rgba(17,37,31,.9),#11251f_30%)] max-xl:px-2 max-xl:pt-1
      max-xl:pb-[calc(6px_+_env(safe-area-inset-bottom))]
    `} aria-label="献花祭奠">
    <div className={`
      ritual-status static z-8 m-0 box-border flex h-11 w-full min-w-0 items-center justify-center rounded-full
      border border-white/25 bg-[rgba(7,27,20,.68)] px-2.5 py-1.5 text-center font-[SimSun,serif] text-[13px]
      leading-[1.5] tracking-[.12em] text-white backdrop-blur-[10px] max-xl:h-6 max-xl:border-0 max-xl:bg-transparent
      max-xl:px-1.5 max-xl:py-0.5 max-xl:text-[11px] max-xl:tracking-[.04em] max-xl:backdrop-filter-none
      [&_span]:mr-2.5 [&_span]:shrink-0 [&_span]:text-[#f1cf71]
    `} role="status" aria-live="polite"><span>{saveError ? "!" : ritual === "complete" ? "✓" : "·"}</span>{saveError || ritualText}</div>
    <div className={`
      world-controls static z-9 m-0 box-border grid w-full grid-cols-1 overflow-hidden rounded-[14px] border
      border-white/28 bg-[rgba(9,31,24,.72)] text-white shadow-[0_18px_50px_rgba(0,0,0,.25)] backdrop-blur-[14px]
      max-xl:grid-cols-[minmax(0,1fr)_92px] max-xl:rounded-[8px]
    `}>
      <div className={`
        world-flower-options grid max-h-[min(360px,max(180px,calc(100svh_-_450px)))] grid-cols-2 overflow-y-auto
        overscroll-contain [scrollbar-width:thin] [scrollbar-color:#8faaa0_transparent] max-xl:flex max-xl:min-w-0
        max-xl:max-h-none max-xl:snap-x max-xl:touch-pan-x max-xl:overflow-x-auto max-xl:overflow-y-hidden
      `} role="radiogroup" aria-label="选择祭奠鲜花">{flowers.map((item) => <button key={item.id} type="button" role="radio" aria-checked={selected === item.id} className={`
        group/flower relative flex min-h-15 min-w-0 cursor-pointer items-center gap-2 border-0 border-r border-b
        border-r-white/12 border-b-white/18 bg-transparent pt-2.5 pr-5.5 pb-2.5 pl-2.5 text-left text-white
        [transition:background-color_.18s,box-shadow_.18s] hover:bg-white/14 aria-checked:bg-[rgba(240,201,103,.24)]
        aria-checked:shadow-[inset_0_0_0_2px_#f0c967] disabled:cursor-wait disabled:opacity-65
        aria-checked:disabled:opacity-100 xl:even:border-r-0 max-xl:min-h-13.5 max-xl:flex-[0_0_62px] max-xl:flex-col
        max-xl:justify-center max-xl:gap-0.5 max-xl:p-1 max-xl:snap-start after:absolute after:top-1.5 after:right-1.5
        after:hidden after:size-[15px] after:place-items-center after:rounded-full after:bg-[#f0c967]
        after:font-[Arial,sans-serif] after:text-[11px] after:leading-none after:font-extrabold after:text-[#17382c]
        aria-checked:after:grid max-xl:after:top-[3px] max-xl:after:right-[3px] max-xl:after:size-[11px]
        max-xl:after:text-[8px] after:content-['✓'] ${selected === item.id ? "selected" : ""}`} onClick={() => setSelected(item.id)} disabled={ritual !== "idle" && ritual !== "complete"}><span className={`
        world-flower-icon shrink-0 text-[26px] text-[#fff7e2] max-xl:w-6 max-xl:text-center max-xl:text-[20px]
        max-xl:leading-[22px] flower-${item.id}`} style={{ color: `#${item.color.toString(16).padStart(6, "0")}` }}>{item.icon}</span><span><strong className="mb-1 block text-[12px] group-aria-checked/flower:text-[#ffe3a0] max-xl:mb-0 max-xl:text-[10px] max-xl:whitespace-nowrap">{item.name}</strong><small className="block text-[9px] tracking-normal text-[#afc0b8] group-aria-checked/flower:text-[#f4e3ba] max-xl:hidden">{item.meaning}</small></span></button>)}</div>
      <button className={`
        ceremony-button flex min-h-15 cursor-pointer flex-col items-center justify-center gap-[7px] border-0
        bg-[#f3d47f] px-5 py-2.5 text-[#183129] max-xl:min-h-13.5 max-xl:p-1.5 [&:hover:not(:disabled)]:bg-[#fff0b8]
        disabled:cursor-wait disabled:opacity-80 [&_strong]:font-[SimSun,serif] [&_strong]:text-[18px]
        [&_strong]:tracking-[.15em] max-xl:[&_strong]:text-[14px] max-xl:[&_strong]:tracking-normal [&_span]:text-[9px]
        [&_span]:tracking-[.14em]
      `} type="button" onClick={openTributeDialog} disabled={saving || ritual !== "idle"}><strong>{ritual === "idle" ? (saving ? "正在保存…" : "开始祭奠") : ritual === "complete" ? "祭奠完成" : "仪式进行中"}</strong></button>
    </div>
    </aside>
    <dialog className={`
      tribute-dialog fixed m-auto box-border h-[456px] max-h-[calc(100dvh_-_32px)] w-[min(420px,calc(100%_-_36px))]
      rounded-[20px] border border-[#cbb78255] bg-[radial-gradient(ellipse_at_50%_0%,#385044_0%,#1b332b_65%)] px-8 xl:py-9
      text-[#fff5df] shadow-[0_32px_100px_#0007,inset_0_0_0_6px_#ffffff03] backdrop:bg-[rgba(5,18,14,.66)]
      backdrop:backdrop-blur-[7px] xl:motion-safe:open:animate-[tribute-appear_.25s_ease-out] max-xl:inset-x-0
      overflow-x-hidden overflow-y-auto overscroll-contain max-xl:h-[344px]
      max-xl:px-5.5 max-xl:[container:tribute-dialog/size] max-xl:[scroll-padding-block:12px]
      max-xl:py-[clamp(8px,calc((var(--memorial-viewport-height,100dvh)_-_220px)_/_4),24px)]
      max-xl:[&:not([data-legacy-zhihu-keyboard])]:top-[calc(var(--memorial-viewport-top,0px)_+_var(--memorial-viewport-height,100dvh)_/_2)]
      max-xl:[&:not([data-legacy-zhihu-keyboard])]:bottom-auto
      max-xl:[&:not([data-legacy-zhihu-keyboard])]:my-0
      max-xl:[&:not([data-legacy-zhihu-keyboard])]:[translate:0_-50%]
      max-xl:[&:not([data-legacy-zhihu-keyboard])]:max-h-[calc(var(--memorial-viewport-height,100dvh)_-_16px)]
      max-xl:motion-safe:[&:not([data-legacy-zhihu-keyboard])]:[transition:top_160ms_ease-out]
      max-xl:data-legacy-zhihu-keyboard:[--legacy-zhihu-keyboard-space:min(50dvh,max(44dvh,280px))]
      max-xl:data-legacy-zhihu-keyboard:pb-3
    `} ref={tributeDialog} aria-labelledby="tribute-title" tabIndex={-1}>
      <form className="tribute-editor" onSubmit={submitOffering}>
        <button className={`
          tribute-close absolute top-2.5 right-3 size-8 cursor-pointer rounded-full border-0 bg-transparent
          font-[sans-serif] text-[24px] leading-none text-[#ddd5c3] hover:bg-[#ffffff10] focus-visible:outline-2
          focus-visible:outline-[#dec58c] focus-visible:-outline-offset-3
        `} type="button" onClick={() => tributeDialog.current?.close()} aria-label="关闭悼词窗口">×</button>
        <div className="tribute-ornament text-center text-[32px] leading-[1.2] text-[#dec58c] max-xl:text-[22px]" aria-hidden="true">✧</div>
        <p className="tribute-eyebrow mx-0 my-2 text-center text-[10px] tracking-[.24em] text-[#ccb98d] max-xl:mt-1 max-xl:mb-1.5">一笺追思 · 寄予山河</p>
        <h2 className={`
          m-0 text-center font-[SimSun,serif] text-[26px] leading-[1.5] tracking-[.18em] text-[#f5ecda]
          max-xl:mb-[18px] max-xl:text-[22px] max-xl:leading-[1.4]
        `} id="tribute-title">写下悼词</h2>
        <p className={`
          tribute-subtitle mx-0 mt-2 mb-7 hidden text-center text-[12px] text-[#b5bfb4] xl:block
        `}>把未尽的话，轻轻留在这里。</p>
        <label className={`
          tribute-input col-span-full grid gap-2 p-0 text-[11px] tracking-[.06em] text-[#d8d3c2] [&_small]:text-right
          [&_small]:text-[10px] [&_small]:text-[#a1b0a3]
        `} htmlFor="memorial-tribute">
          <span className="tribute-input-heading flex items-end justify-between gap-3">
            <span>悼词（至少 {minimumTributeLength} 字）</span>
            <small>{tribute.length}/40</small>
          </span>
          
          <textarea
            className={`
              box-border w-full resize-none overflow-y-auto rounded-[10px] border border-[#d5bd8440] bg-[#11251f]
              bg-[linear-gradient(#ffffff04,#ffffff04)] px-3.5 py-[13px] font-[SimSun,serif] text-[16px] leading-[1.9]
              text-[#f5ecda] caret-[#dec58c] placeholder:text-[#819489] focus-visible:outline focus-visible:outline-[#dec58c]
              focus-visible:outline-offset-2 max-xl:px-3 max-xl:py-[9px] max-xl:leading-[1.7] max-xl:[scroll-margin-block:12px]
            `}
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
        </label>
        <button className={`
          tribute-done mt-6.5 flex w-full cursor-pointer items-center justify-center gap-5 rounded-[10px] border
          border-[#edd7a5] bg-[linear-gradient(120deg,#ecdbb2,#ceb37b)] p-[13px] text-[13px] tracking-[.1em]
          text-[#263b2d] shadow-[0_4px_18px_#0002] max-xl:mt-5 max-xl:p-[11px] hover:brightness-[1.06]
          max-xl:[.tribute-dialog[data-legacy-zhihu-keyboard]_&]:mt-2
          focus-visible:outline-2 focus-visible:outline-[#dec58c] focus-visible:-outline-offset-3
          disabled:cursor-not-allowed disabled:opacity-45 disabled:filter-none
        `} type="submit" disabled={!tributeIsLongEnough || ritual !== "idle"}>献花祭奠 <span aria-hidden="true">→</span></button>
      </form>
    </dialog>
  </section>;
}









