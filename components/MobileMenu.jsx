"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./MobileMenu.module.css";

const sections = [
  ["#check", "בדיקת התאמה ומידה", "M2 16 16 2l6 6L8 22z M6 12l3 3m1-7 2 2m2-6 3 3"],
  ["#film", "איך מחליפים רפידה?", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM10 8l6 4-6 4Z"],
  ["#voices", "ביקורות", "m12 2 3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z"],
  ["#trial32", "30 ימי ניסיון", "M12 2 3 6v6q1 6 9 10 8-4 9-10V6z M8 12l3 3 5-6"],
  ["#faq", "שאלות נפוצות", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17h.01"],
];

function Icon({ path }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

export default function MobileMenu() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 851px)");
    const reset = () => { if (desktop.matches) ref.current?.close(); };
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);

  function show() {
    ref.current.showModal();
    ref.current.scrollTop = 0;
    setOpen(true);
  }

  function dismiss() {
    const panel = ref.current;
    if (!panel.open) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return panel.close();
    const exit = panel.animate([{ transform: "translateX(0)" }, { transform: "translateX(100%)" }], {duration: 170, easing: "ease-in"});
    exit.onfinish = () => panel.close();
  }

  function navigate(event) {
    ref.current.close();
    if (event.currentTarget.hash === "#check" && window.openFit32) {
      event.preventDefault();
      window.openFit32();
    }
  }

  return <>
    <button id="toggle24" aria-label="תפריט" aria-controls="menu24" aria-expanded={open} aria-haspopup="dialog" onClick={show}>
      <Icon path="M3 5h18M3 12h18M9 19h12"/>
    </button>
    <dialog ref={ref} id="menu24" className={styles.drawer} aria-labelledby="menuTitle"
      onClose={() => setOpen(false)}
      onClick={event => { if (event.target === ref.current && event.clientX < ref.current.getBoundingClientRect().left) dismiss(); }}
      onCancel={event => { event.preventDefault(); dismiss(); }}>
      <header>
        <strong id="menuTitle">תפריט</strong>
        <button aria-label="סגירת התפריט" onClick={dismiss}><Icon path="M5 5l14 14M19 5 5 19"/></button>
      </header>
      <a className={styles.feature} href="#exploded" onClick={navigate}>
        <b dir="ltr">SHIFT 01</b>
        <span>להכיר את הרפידה ←</span>
        <svg aria-hidden="true" viewBox="0 0 260 240">
          <use href="#unit7" transform="translate(88 126) rotate(-89) scale(.455 .455) translate(-250 -140)"/>
          <use href="#unit7" transform="translate(170 119) rotate(-61) scale(.455 -.455) translate(-250 -140)"/>
        </svg>
      </a>
      <ul>
        {sections.map(([href, label, path]) => <li key={href}>
          <a href={href} onClick={navigate} aria-haspopup={href==="#check" ? "dialog" : undefined}>
            <Icon path={path}/>{label}<Icon path="m15 6-6 6 6 6"/>
          </a>
        </li>)}
      </ul>
      <div className={styles.bottom}>
        <a href="#pairTop" onClick={navigate}>לבחירת חבילה · מ־179 ₪<Icon path="M21 12H3m7-7-7 7 7 7"/></a>
      </div>
    </dialog>
  </>;
}

