"use client";

import { useActionState, useEffect, useRef } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, submit, pending] = useActionState(login, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;
    const page = form?.closest<HTMLElement>(".admin-login");
    const viewport = window.visualViewport;
    if (!form || !page) return;

    const insetProperty = "--admin-keyboard-inset";
    let frame = 0;
    let keyboardCheck = 0;

    const adjustForKeyboard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = document.activeElement;
        if (!(field instanceof HTMLInputElement) || !form.contains(field) || (viewport && viewport.scale !== 1)) {
          page.style.removeProperty(insetProperty);
          return;
        }

        const height = viewport?.height ?? window.innerHeight;
        const offsetTop = viewport?.offsetTop ?? 0;
        const inset = Math.max(0, document.documentElement.clientHeight - height);
        page.style.setProperty(insetProperty, `${inset}px`);

        const fieldBounds = field.getBoundingClientRect();
        const margin = 16;
        const visibleTop = offsetTop + margin;
        const visibleBottom = offsetTop + height - margin;
        if (fieldBounds.bottom > visibleBottom) {
          window.scrollBy({ top: fieldBounds.bottom - visibleBottom, behavior: "instant" });
        } else if (fieldBounds.top < visibleTop) {
          window.scrollBy({ top: fieldBounds.top - visibleTop, behavior: "instant" });
        }
      });
    };

    const onFocus = () => {
      adjustForKeyboard();
      window.clearTimeout(keyboardCheck);
      // Some mobile browsers update the viewport after the keyboard animation.
      keyboardCheck = window.setTimeout(adjustForKeyboard, 500);
    };

    window.addEventListener("resize", adjustForKeyboard);
    viewport?.addEventListener("resize", adjustForKeyboard);
    form.addEventListener("focusin", onFocus);
    form.addEventListener("focusout", adjustForKeyboard);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(keyboardCheck);
      window.removeEventListener("resize", adjustForKeyboard);
      viewport?.removeEventListener("resize", adjustForKeyboard);
      form.removeEventListener("focusin", onFocus);
      form.removeEventListener("focusout", adjustForKeyboard);
      page.style.removeProperty(insetProperty);
    };
  }, []);

  return (
    <form ref={formRef} className={`
      admin-form gap-[17px] grid [&_label]:gap-2 [&_label]:text-[.875rem] [&_label]:font-[650] [&_label]:grid
      [&_input]:bg-[#fafaff] [&_input]:[border:1px_solid_#cdd1e1] [&_input]:rounded-[10px] [&_input]:w-full
      [&_input]:min-h-12 [&_input]:py-[11px] [&_input]:px-[13px] [&_input]:text-[1rem] [&_input]:font-normal
      [&_input:focus]:[border-color:var(--admin-accent)] [&_input:focus]:bg-[#fff]
    `} action={submit} autoComplete="off">
      <label>
        <span>账号</span>
        <input name="username" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={64} required />
      </label>
      <label>
        <span>密码</span>
        <input name="password" type="password" autoComplete="new-password" maxLength={256} required />
      </label>
      {state?.error && <p className={`admin-error text-[#a32422] bg-[#fff2f1] rounded-[8px] m-0 py-[9px] px-3 text-[.875rem] [.admin-review-form_&]:mt-2`} role="alert">{state.error}</p>}
      <button className={`
        admin-submit text-[#fff] [background:linear-gradient(110deg,#6249df,#4631c8)] rounded-[10px] min-h-12 mt-[3px]
        py-2.5 px-4 font-bold [box-shadow:0_5px_12px_#4c3ad233] [&:hover:not(:disabled)]:bg-[#4230bb]
        disabled:[cursor:wait] disabled:opacity-75
      `} disabled={pending}>{pending ? "正在登录…" : "登录"}</button>
    </form>
  );
}
