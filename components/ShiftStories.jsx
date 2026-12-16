"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ShiftStories.module.css";

const scenes = [
  {
    image: "cafe-v2",
    alt: "מלצרית נשענת על קצה שולחן בזמן הפינוי ומביטה בנעלי העבודה שלה",
    place: "במסעדה",
    title: "״איך עברו רק שבע דקות?״",
    lines: [
      "אני נשבעת שלפני רגע השעה הייתה 14:10.",
      "מאז פיניתי שני שולחנות, הוצאתי שלוש מנות ורצתי למטבח ארבע פעמים.",
      "אני מציצה שוב בשעון. 14:17.",
    ],
    punch: "העקבים כבר כואבים. ועוד שלוש שעות עד סוף המשמרת.",
  },
  {
    image: "shop-v2",
    alt: "מבט מפתח המחסן בחנות הבגדים אל כיסא פנוי בין הארגזים",
    place: "בחנות",
    title: "״אני רק קופץ למחסן לרגע.״",
    lines: [
      "רבע שעה אני נשען על הדלפק, מעביר משקל מרגל לרגל.",
      "המדפים מלאים. אני יודע בדיוק מה אני מחפש שם.",
    ],
    punch: "מאחורי הדלת, בין כל הארגזים, יש כיסא.",
  },
  {
    image: "ward-v2",
    alt: "מבט של אחות על כוס הקפה שנשארה על הדלפק ועל נעלי העבודה שלה",
    place: "בבית החולים",
    title: "״רק שלוק אחד מהקפה.״",
    lines: [
      "סוף סוף התיישבתי. עוד לפני השלוק הראשון קראו לי מהחדר ליד.",
      "אחרי כמה דקות חזרתי לכוס שלי.",
    ],
    punch: "הקפה עוד חם. הרגליים שלי כבר גמורות.",
  },
];

export default function ShiftStories() {
  const track = useRef(null);
  const stage = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = track.current;
    const panel = stage.current;
    let frame;
    function measure() {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      const distance = bounds.height - panel.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      setActive(Math.min(scenes.length - 1, Math.floor(progress * scenes.length)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    let start;
    function swipe(e) {
      if (e.type === "touchstart") {
        start = e.touches.length === 1 ? e.touches[0] : null;
        return;
      }
      if (!start || getComputedStyle(panel).position !== "sticky") return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      const distance = root.offsetHeight - panel.offsetHeight;
      const rect = root.getBoundingClientRect();
      if (distance <= 0) return;
      const index = Math.max(0, Math.min(scenes.length - 1, Math.floor(-rect.top / distance * scenes.length)));
      const next = index + Math.sign(dx);
      if (next < 0 || next >= scenes.length) return;
      window.scrollTo({top: window.scrollY + rect.top + distance * (next + .5) / scenes.length, behavior: "instant"});
    }
    panel.addEventListener("touchstart", swipe, {passive:true});
    panel.addEventListener("touchend", swipe);
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    resize.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      panel.removeEventListener("touchstart", swipe);
      panel.removeEventListener("touchend", swipe);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="shift-1417" aria-label="שלושה רגעים באמצע משמרת" className={styles.story}>
      <div className={styles.track} ref={track}>
        <div className={styles.stage} ref={stage}>
          {scenes.map((scene, i) => (
            <article key={scene.image} data-current={i === active}>
              <div className={styles.shot}>
                <img src={`/media/shift-${scene.image}.png`} loading="lazy" width="1254" height="1254" alt={scene.alt} />
                <div className={styles.location}>
                  <span dir="ltr">0{i + 1} / 03</span>{scene.place}
                </div>
                <time dateTime="14:17" dir="ltr">14:17</time>
                <div className={styles.steps} aria-hidden="true">
                  {scenes.map((step, j) => <i key={step.image} data-lit={i === j} />)}
                </div>
              </div>
              <div className={styles.copy}>
                <h2>{scene.title}</h2>
                {scene.lines.map(line => <p key={line}>{line}</p>)}
                <strong>{scene.punch}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.outro}>
        <h2>שלוש משמרות.<br/><em>אותה תחושה.</em></h2>
        <p>בבוקר הנעליים היו נוחות. מה השתנה בכמה שעות?</p>
        <p>ואיך זה שגם כשהמשמרת נגמרת, הרגליים עדיין בעבודה?</p>
      </div>
    </section>
  );
}
