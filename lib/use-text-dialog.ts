import { useEffect, type RefObject } from "react";
import { useLegacyZhihuKeyboard } from "./use-legacy-zhihu-keyboard";

export const textDialogClassName = `
  text-entry-dialog fixed m-auto overflow-x-hidden overflow-y-auto overscroll-contain backdrop:touch-none
  max-xl:inset-x-0 max-xl:h-80 max-xl:[container:text-entry/size] max-xl:[scroll-padding-block:8px]
  max-xl:[&:not([data-legacy-zhihu-keyboard])]:top-[calc(var(--text-dialog-viewport-top,0px)_+_var(--text-dialog-viewport-height,100dvh)_/_2)]
  max-xl:[&:not([data-legacy-zhihu-keyboard])]:bottom-auto
  max-xl:[&:not([data-legacy-zhihu-keyboard])]:my-0
  max-xl:[&:not([data-legacy-zhihu-keyboard])]:[translate:0_-50%]
  max-xl:[&:not([data-legacy-zhihu-keyboard])]:max-h-[calc(var(--text-dialog-viewport-height,100dvh)_-_16px)]
  max-xl:motion-safe:[&[data-edge-browser]:not([data-legacy-zhihu-keyboard])]:[transition:top_160ms_ease-out]
  max-xl:data-legacy-zhihu-keyboard:[--legacy-zhihu-keyboard-space:min(50dvh,max(44dvh,280px))]
  open:data-legacy-zhihu-keyboard:top-auto
  open:data-legacy-zhihu-keyboard:bottom-[calc(var(--legacy-zhihu-keyboard-space,50dvh)_+_8px)]
  open:data-legacy-zhihu-keyboard:my-0
  open:data-legacy-zhihu-keyboard:max-h-[calc(100dvh_-_var(--legacy-zhihu-keyboard-space,50dvh)_-_16px)]
`;

export const textDialogTextareaClassName = `
  max-xl:h-[var(--text-dialog-input-height,100px)] max-xl:[scroll-margin-block:8px]
  max-xl:max-h-[max(44px,calc(100cqh_-_136px))]
`;

export function useTextDialog(
  dialogRef: RefObject<HTMLDialogElement | null>,
  viewportScope: "dialog" | "root" = "dialog",
) {
  useLegacyZhihuKeyboard(dialogRef);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const viewport = window.visualViewport;
    const target = viewportScope === "root" ? document.documentElement : dialog;
    dialog.toggleAttribute("data-edge-browser", /\bEdg(?:A|iOS)?\//.test(navigator.userAgent));
    const updateViewport = () => {
      const height = viewport?.height ?? window.innerHeight;
      target.style.setProperty("--text-dialog-viewport-height", `${height}px`);
      target.style.setProperty("--text-dialog-viewport-top", `${viewport?.offsetTop ?? 0}px`);
    };
    updateViewport();
    viewport?.addEventListener("resize", updateViewport);
    viewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    return () => {
      dialog.removeAttribute("data-edge-browser");
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
      target.style.removeProperty("--text-dialog-viewport-height");
      target.style.removeProperty("--text-dialog-viewport-top");
    };
  }, [dialogRef, viewportScope]);

  useEffect(() => {
    const dialog = dialogRef.current;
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

    const stopTouch = (event?: TouchEvent) => {
      if (event && event.touches.length > 0) return;
      previousTouch = undefined;
      touchStartedInDialog = false;
      document.removeEventListener("touchmove", keepTouchInsideDialog, true);
    };
    document.addEventListener("touchstart", startTouch, { capture: true, passive: true });
    const closeDialog = () => stopTouch();
    document.addEventListener("touchend", stopTouch, true);
    document.addEventListener("touchcancel", stopTouch, true);
    dialog.addEventListener("close", closeDialog);
    return () => {
      document.removeEventListener("touchstart", startTouch, true);
      document.removeEventListener("touchend", stopTouch, true);
      document.removeEventListener("touchcancel", stopTouch, true);
      dialog.removeEventListener("close", closeDialog);
      stopTouch();
    };
  }, [dialogRef]);

  return () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    // Focus inside the initiating tap so mobile browsers can open the keyboard.
    dialog.querySelector("textarea")?.focus({ preventScroll: true });
  };
}
