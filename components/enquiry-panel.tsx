"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { submitEnquiry } from "@/lib/actions/submit-enquiry";
import {
  buildWhatsAppEnquiryUrl,
  enquiryDetailsSchema,
  enquiryScreen1Schema,
  firstIssue,
} from "@/lib/validations/enquiry";

type CourseOption = { id: string; name: string };
type OpenEnquiry = (courseId: string | undefined, opener: HTMLElement) => void;

const EnquireContext = createContext<OpenEnquiry | null>(null);

export function useEnquire(): OpenEnquiry {
  const open = useContext(EnquireContext);
  if (!open) throw new Error("Enquire is only available on the public page.");
  return open;
}

export function EnquireButton({
  courseId,
  className,
  children,
}: {
  courseId?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const open = useEnquire();
  return (
    <button type="button" className={className ?? "btn-gold"} onClick={(event) => open(courseId, event.currentTarget)}>
      {children ?? "Enquire"}
    </button>
  );
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: { sitekey: string; callback: (token: string) => void },
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

const fieldClass = "mt-1 w-full border-0 border-b border-line bg-transparent py-2.5";

export function EnquiryRoot({
  courses,
  turnstileSiteKey,
  children,
}: {
  courses: CourseOption[];
  turnstileSiteKey: string;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<1 | 2 | "done">(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [courseId, setCourseId] = useState("unsure");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [field, setField] = useState("");
  const [pending, setPending] = useState(false);
  const [token, setToken] = useState("");
  const [turnstileFailed, setTurnstileFailed] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function openPanel(nextCourseId: string | undefined, opener: HTMLElement) {
    openerRef.current = opener;
    setCourseId(nextCourseId ?? "unsure");
    setError("");
    setField("");
    setToken("");
    setTurnstileFailed(false);
    setWhatsappUrl("");
    setScreen(1);
    setOpen(true);
  }

  function closePanel() {
    setOpen(false);
    openerRef.current?.focus();
  }

  useEffect(() => {
    if (!open || !panelRef.current) return;
    const root = panelRef.current;
    const items = () =>
      [...root.querySelectorAll<HTMLElement>("a[href], button, input, select, textarea")].filter(
        (element) => !element.hasAttribute("disabled"),
      );
    root.querySelector<HTMLElement>("input, select, textarea, a[href]")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePanel();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = items();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, screen]);

  useEffect(() => {
    if (!open || screen !== 2 || !turnstileSiteKey || !turnstileRef.current) return;
    let cancelled = false;
    let widgetId = "";

    function render() {
      if (cancelled || !turnstileRef.current || !window.turnstile) return;
      if (widgetId) window.turnstile.remove(widgetId);
      widgetId = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        callback: (next) => setToken(next),
      });
    }

    if (window.turnstile) {
      render();
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = render;
      script.onerror = () => {
        if (!cancelled) setTurnstileFailed(true);
      };
      document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [open, screen, turnstileSiteKey]);

  function continueToDetails() {
    const parsed = enquiryScreen1Schema.safeParse({ name, phone, courseId });
    if (!parsed.success) {
      const issue = firstIssue(parsed.error);
      setField(issue.field ?? "");
      setError(issue.message);
      return;
    }
    setName(parsed.data.name);
    setPhone(parsed.data.phone);
    setError("");
    setField("");
    setScreen(2);
  }

  function send() {
    setError("");
    setField("");
    const parsed = enquiryDetailsSchema.safeParse({
      name,
      phone,
      courseId,
      email,
      message,
    });
    if (!parsed.success) {
      const issue = firstIssue(parsed.error);
      setField(issue.field ?? "");
      setError(issue.message);
      if (issue.field === "name" || issue.field === "phone" || issue.field === "courseId") setScreen(1);
      return;
    }

    setPending(true);
    const courseLabel =
      parsed.data.courseId === "unsure"
        ? "Not sure yet"
        : (courses.find((course) => course.id === parsed.data.courseId)?.name ?? "Selected course");

    const url = buildWhatsAppEnquiryUrl({
      name: parsed.data.name,
      phone: parsed.data.phone,
      courseLabel,
      email: parsed.data.email,
      message: parsed.data.message,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
    setScreen("done");
    setPending(false);

    void submitEnquiry({
      ...parsed.data,
      turnstileToken: token,
    });
  }

  return (
    <EnquireContext.Provider value={openPanel}>
      {children}
      {open ? <div className="fixed inset-0 z-40 bg-navy/40" onClick={closePanel} /> : null}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-50 border-t-[3px] border-navy bg-surface p-5 min-[720px]:inset-x-auto min-[720px]:right-5 min-[720px]:bottom-5 min-[720px]:w-[400px]"
      >
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="text-[28px] font-bold">
            Enquire
          </h2>
          <button type="button" className="text-[28px] leading-none" onClick={closePanel} aria-label="Close">
            ×
          </button>
        </div>

        {screen === "done" ? (
          <div className="mt-4 space-y-3">
            <p>
              WhatsApp is opening with your details for <strong>+91 87666 43012</strong>. Tap Send in WhatsApp to complete your enquiry.
            </p>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full border border-navy bg-navy px-4 py-2.5 text-center font-bold text-white no-underline transition-colors hover:bg-blue"
              >
                Open WhatsApp
              </a>
            ) : null}
            <button
              type="button"
              className="btn-link"
              onClick={() => {
                setScreen(1);
                setError("");
                setField("");
              }}
            >
              Edit details
            </button>
          </div>
        ) : null}

        {screen === 1 ? (
          <div className="mt-2">
            <label className="mt-3.5 block font-semibold">
              Name
              <input className={fieldClass} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
            </label>
            <label className="mt-3.5 block font-semibold">
              Mobile
              <input className={fieldClass} value={phone} inputMode="tel" autoComplete="tel" onChange={(event) => setPhone(event.target.value)} />
            </label>
            <label className="mt-3.5 block font-semibold">
              Course
              <select className={fieldClass} value={courseId} onChange={(event) => setCourseId(event.target.value)}>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
                <option value="unsure">Not sure yet</option>
              </select>
            </label>
            {error && (field === "name" || field === "phone" || field === "courseId" || field === "") ? (
              <p className="mt-2 text-danger">{error}</p>
            ) : null}
            <button type="button" className="btn-gold mt-4 w-full" onClick={continueToDetails}>
              Continue
            </button>
            <p className="mt-2 text-center text-soft">1 of 2</p>
          </div>
        ) : null}

        {screen === 2 ? (
          <div className="mt-2">
            <label className="mt-3.5 block font-semibold">
              Email
              <input className={fieldClass} value={email} autoComplete="email" onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="mt-3.5 block font-semibold">
              Note, optional
              <textarea className={`${fieldClass} min-h-[72px]`} value={message} onChange={(event) => setMessage(event.target.value)} />
            </label>
            <p className="mt-3 text-[15px] text-soft">
              Sending opens WhatsApp (+91 87666 43012) with these details pre-filled.{" "}
              <Link className="btn-link" href="/privacy-policy" onClick={() => setOpen(false)}>
                Privacy Policy
              </Link>
              .
            </p>
            {turnstileSiteKey ? <div ref={turnstileRef} className="mt-3" /> : null}
            {error ? <p className="mt-2 text-danger">{error}</p> : null}
            <button
              type="button"
              className="btn-gold mt-4 w-full"
              disabled={pending || (Boolean(turnstileSiteKey) && !turnstileFailed && !token)}
              onClick={send}
            >
              {pending ? "Sending" : "Send"}
            </button>
            <button type="button" className="btn-link mt-2.5" onClick={() => setScreen(1)}>
              Back
            </button>
            <p className="mt-2 text-center text-soft">2 of 2</p>
          </div>
        ) : null}
      </aside>
    </EnquireContext.Provider>
  );
}
