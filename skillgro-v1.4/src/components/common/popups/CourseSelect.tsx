"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { BROCHURE_COURSE_GROUPS } from "@/data/brochure-courses";
import "./lead-popup.css";

interface CourseSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  invalid: boolean;
  describedBy?: string;
}

const LIST_MAX_HEIGHT = 280;
const GAP = 4;

/** Custom, keyboard-accessible course dropdown with grouped options. */
export default function CourseSelect({ id, value, onChange, onBlur, invalid, describedBy }: CourseSelectProps) {
  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number }>({ left: 0, width: 0 });

  const flat = useMemo(() => BROCHURE_COURSE_GROUPS.flatMap((g) => g.courses.map((c) => c.title)), []);

  const place = () => {
    const r = triggerRef.current?.getBoundingClientRect();
    if (!r) return;
    const below = window.innerHeight - r.bottom;
    const openUp = below < LIST_MAX_HEIGHT + GAP && r.top > below;
    setPos(openUp
      ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + GAP }
      : { left: r.left, width: r.width, top: r.bottom + GAP });
  };

  const openList = () => {
    place();
    setActive(Math.max(0, flat.indexOf(value)));
    setOpen(true);
  };

  const closeList = (focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
    onBlur();
  };

  const choose = (title: string) => {
    onChange(title);
    closeList();
  };

  // Keep the active option in view.
  useLayoutEffect(() => {
    if (!open || active < 0) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  // Close on outside click, page scroll or resize.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!triggerRef.current?.contains(t) && !listRef.current?.contains(t)) closeList(false);
    };
    const onMove = (e: Event) => {
      if (listRef.current?.contains(e.target as Node)) return;
      closeList(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("resize", onMove);
    window.addEventListener("scroll", onMove, true);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onMove, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); setActive((i) => Math.min(flat.length - 1, i + 1)); break;
      case "ArrowUp": e.preventDefault(); setActive((i) => Math.max(0, i - 1)); break;
      case "Home": e.preventDefault(); setActive(0); break;
      case "End": e.preventDefault(); setActive(flat.length - 1); break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (active >= 0) choose(flat[active]);
        break;
      case "Escape":
        // Close only the list, not the whole popup.
        e.preventDefault();
        e.stopPropagation();
        closeList();
        break;
      case "Tab":
        closeList(false);
        break;
    }
  };

  let index = -1;

  return (
    <div className="course-select">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`course-select__trigger${value ? "" : " is-placeholder"}${open ? " is-open" : ""}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="course-select__value">{value || "Select a course"}</span>
        <i className="fas fa-chevron-down course-select__chevron" aria-hidden="true"></i>
      </button>

      {/* The list is fixed-positioned, so it renders at page level: inside the popup, the popup's
          open animation (a CSS transform) would otherwise move and clip it so it never shows.
          React events still bubble through the component tree, so the popup stays open on a pick. */}
      {open && createPortal(
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          className="course-select__list"
          style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: LIST_MAX_HEIGHT }}
        >
          {BROCHURE_COURSE_GROUPS.map((group) => (
            <div key={group.label} role="group" aria-labelledby={`${listId}-g-${group.label}`}>
              <div id={`${listId}-g-${group.label}`} className="course-select__group">{group.label}</div>
              {group.courses.map((c) => {
                index += 1;
                const i = index;
                const selected = c.title === value;
                return (
                  <div
                    key={c.title}
                    id={`${listId}-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={selected}
                    className={`course-select__option${i === active ? " is-active" : ""}${selected ? " is-selected" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(c.title)}
                  >
                    <span>{c.title}</span>
                    {selected && <i className="fas fa-check" aria-hidden="true"></i>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </div>
  );
}
