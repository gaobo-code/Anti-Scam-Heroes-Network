import { useEffect, type RefObject } from "react";

export function useLegacyZhihuKeyboard(dialogRef: RefObject<HTMLDialogElement | null>) {
  useEffect(() => {
    const dialog = dialogRef.current;
    const ua = navigator.userAgent;
    const chromeVersion = /\bChrome\/(\d+)\b/i.exec(ua)?.[1];
    if (
      !dialog ||
      !/\bAndroid\b/i.test(ua) ||
      !/\bZhihuHybrid\b/i.test(ua) ||
      !/\bwv\b/i.test(ua) ||
      !chromeVersion ||
      Number(chromeVersion) >= 139
    ) return;

    const input = dialog.querySelector("textarea");
    if (!input) return;

    const viewport = window.visualViewport;
    const readHeights = () => ({
      visual: viewport?.height ?? window.innerHeight,
      layout: document.documentElement.clientHeight,
    });
    let beforeFocus: ReturnType<typeof readHeights> | null = null;
    let settleTimer: number | undefined;
    let previousScrollTop: number | undefined;

    const reset = () => {
      window.clearTimeout(settleTimer);
      beforeFocus = null;
      if (previousScrollTop !== undefined) {
        dialog.removeAttribute("data-legacy-zhihu-keyboard");
        dialog.scrollTop = previousScrollTop;
        previousScrollTop = undefined;
      }
    };

    const handleResize = () => {
      if (!beforeFocus) return;
      const current = readHeights();
      if (beforeFocus.visual - current.visual > 2 || beforeFocus.layout - current.layout > 2) {
        reset();
      }
    };

    const handleFocus = () => {
      if (!dialog.open || input.readOnly) return;
      window.clearTimeout(settleTimer);
      beforeFocus = readHeights();
      // Match the divination form's timing before falling back to a compact dialog.
      settleTimer = window.setTimeout(() => {
        handleResize();
        if (!beforeFocus || !dialog.open || document.activeElement !== input) return;

        previousScrollTop ??= dialog.scrollTop;
        dialog.setAttribute("data-legacy-zhihu-keyboard", "");
        const inputBottom = input.getBoundingClientRect().bottom;
        const dialogBottom = dialog.getBoundingClientRect().bottom;
        if (inputBottom + 8 > dialogBottom) dialog.scrollTop += inputBottom + 8 - dialogBottom;
      }, 350);
    };

    const handlePointerDown = () => {
      if (document.activeElement === input && !beforeFocus) handleFocus();
    };

    const handleBlur = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !dialog.contains(event.relatedTarget)) reset();
    };

    input.addEventListener("focus", handleFocus);
    input.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("focusout", handleBlur);
    dialog.addEventListener("close", reset);
    viewport?.addEventListener("resize", handleResize);
    window.addEventListener("resize", handleResize);

    return () => {
      reset();
      input.removeEventListener("focus", handleFocus);
      input.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("focusout", handleBlur);
      dialog.removeEventListener("close", reset);
      viewport?.removeEventListener("resize", handleResize);
      window.removeEventListener("resize", handleResize);
    };
  }, [dialogRef]);
}
