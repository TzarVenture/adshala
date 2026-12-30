"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  END, FADE_MS, MIDNIGHT, SEEN_COUNTDOWN, STRIKE, isSkippedRoute, type NewYearBoot,
} from "./newYearClock";
import type { NewYearSceneProps, Phase } from "./NewYearScene";

/*
 * Decides when the New Year overlay shows; the art lives in NewYearScene, which is
 * only downloaded when it is needed. See newYearClock.ts for the times and previews.
 */
const COUNTDOWN_MS = 10000; // from page load, so a slow phone does not wait longer
const COUNTDOWN_MIN_MS = 5000;

const getBoot = () => (window as unknown as { __adsshalaNewYear?: NewYearBoot }).__adsshalaNewYear;
const uncover = () => document.documentElement.removeAttribute("data-ny");
const loadScene = () => import("./NewYearScene").then((m) => m.default);

// Overlay due on this load: fetch the scene now instead of after the whole page has hydrated
if (typeof document !== "undefined" && document.documentElement.hasAttribute("data-ny")) loadScene().catch(() => {});

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
const isField = (el: Element | null): el is Field =>
  !!el && el.matches("input:not([type=button]):not([type=submit]):not([type=hidden]), textarea, select");

/** A broken overlay must never take the site down with it. */
class Guard extends React.Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function NewYear() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [Scene, setScene] = useState<React.ComponentType<NewYearSceneProps> | null>(null);

  const phaseRef = useRef<Phase | null>(null);
  const seen = useRef(new Set<string>()); // for previews and when sessionStorage is blocked
  const touched = useRef(new Set<Field>());
  const loaded = useRef(false);
  const removeTimer = useRef(0);

  const now = () => Date.now() + (getBoot()?.offset ?? 0);

  const hasSeen = (key: string) => {
    if (seen.current.has(key)) return true;
    try {
      return !getBoot()?.forced && sessionStorage.getItem(key) === "1";
    } catch {
      return false;
    }
  };
  const markSeen = (key: string) => {
    seen.current.add(key);
    try {
      if (!getBoot()?.forced) sessionStorage.setItem(key, "1");
    } catch {}
  };

  const open = useCallback((next: Phase) => {
    window.clearTimeout(removeTimer.current);
    phaseRef.current = next;
    setLeaving(false);
    setPhase(next);
    const cancel = () => {
      phaseRef.current = null;
      setPhase(null);
      uncover();
    };
    loadScene().then((C) => {
      // Too slow: the visitor is already reading the page, so leave them to it
      if (next === "countdown" && getBoot()?.expired) cancel();
      else setScene(() => C);
    }, cancel);
  }, []);

  const close = useCallback((instant = false) => {
    if (!phaseRef.current) return;
    phaseRef.current = null;
    uncover();
    setLeaving(true);
    window.clearTimeout(removeTimer.current);
    removeTimer.current = window.setTimeout(() => {
      setPhase(null);
      setLeaving(false);
    }, instant ? 0 : FADE_MS);
  }, []);

  // Fields the visitor has typed in on this page: don't cover a half-filled form.
  useEffect(() => {
    const onInput = (e: Event) => {
      if (isField(e.target as Element)) touched.current.add(e.target as Field);
    };
    document.addEventListener("input", onInput, true);
    document.addEventListener("change", onInput, true);
    return () => {
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("change", onInput, true);
    };
  }, []);

  useEffect(() => {
    const boot = getBoot();
    if (!boot) return;

    const fillingForm = () =>
      isField(document.activeElement) || [...touched.current].some((f) => f.isConnected && f.value !== "");

    /** `arrive`: a page load, a new page or a return to the tab, as opposed to a timer going off mid-page. */
    const update = (arrive: boolean) => {
      const t = now();
      const current = phaseRef.current;

      if (isSkippedRoute(pathname) || t >= END) {
        if (current) {
          phaseRef.current = null;
          setPhase(null);
        }
        uncover();
        return;
      }
      if (current) {
        const due: Phase = t >= MIDNIGHT ? "happy" : t >= STRIKE ? "strike" : "countdown";
        if (due !== current) open(due);
        return;
      }
      if (t < STRIKE) return;
      const crossing = t < MIDNIGHT + 5000;
      if ((arrive || crossing) && !fillingForm()) {
        open(t >= MIDNIGHT ? "happy" : "strike");
      }
    };

    if (!loaded.current) {
      loaded.current = true;
      const t = now();
      if (t < STRIKE && !isSkippedRoute(pathname) && !boot.skipCountdown && !boot.expired && !hasSeen(SEEN_COUNTDOWN)) {
        markSeen(SEEN_COUNTDOWN);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the clock can only be read in the browser
        open("countdown");
      }
    }
    update(true);
    if (!phaseRef.current) uncover();

    // Wake at the next boundary. Capped, because timers drift while a laptop sleeps.
    let timer = 0;
    const schedule = () => {
      const t = now();
      const next = [STRIKE, MIDNIGHT, END].find((at) => at > t);
      if (!next) return;
      if (next !== END && next - t < 90_000) loadScene().catch(() => {});
      timer = window.setTimeout(() => {
        update(false);
        schedule();
      }, Math.min(next - t + 20, 30_000));
    };
    schedule();

    const onVisible = () => {
      if (!document.hidden) update(true);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [pathname, open]);

  // The countdown fades into the site by itself. The 1 January overlay stays up until END.
  useEffect(() => {
    if (phase !== "countdown" || !Scene) return;
    const timer = window.setTimeout(() => close(), Math.max(COUNTDOWN_MIN_MS, COUNTDOWN_MS - performance.now()));
    return () => window.clearTimeout(timer);
  }, [phase, Scene, close]);

  if (!phase || !Scene) return null;
  return (
    <Guard onError={() => close(true)}>
      <Scene phase={phase} leaving={leaving} now={now} onClose={() => close()} />
    </Guard>
  );
}
