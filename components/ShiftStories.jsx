"use client";

import { useRef, useState } from "react";
import styles from "./ShiftStories.module.css";

const scenes = [
  {
    image: "cafe-v2",
    alt: "מלצרית נשענת על קצה שולחן בזמן הפינוי ומביטה בנעלי העבודה שלה",
    place: "במסעדה",
    title: "״איך עברו רק שבע דקות?״",
    lines: [
      "לפני רגע השעה הייתה 14:10.",
      "מאז פיניתי שני שולחנות ורצתי למטבח ארבע פעמים.",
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
      "כבר רבע שעה אני נשען על הדלפק ומעביר משקל מרגל לרגל.",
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
  const [active, setActive] = useState(0);

  function updateIndex({ currentTarget: row }) {
    const range = row.scrollWidth - row.clientWidth;
    if (range > 0) {
      const fraction = Math.min(1, Math.abs(row.scrollLeft) / range);
      setActive(Math.round(fraction * (scenes.length - 1)));
    }
  }

  function selectScene(index) {
    const row = track.current;
    row.scrollTo({
      left: -(row.children[index].offsetWidth + 12) * index,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section id="shift-1417" aria-labelledby="shift-title" className={styles.story}>
      <h2 id="shift-title" className={styles.heading}>שלוש משמרות. <em>אותה תחושה.</em></h2>
      <div ref={track} className={styles.track} dir="rtl" onScroll={updateIndex}>
      {scenes.map((scene, i) => (
        <article key={scene.image} id={scene.image}>
          <div className={styles.shot}>
            <img src={`/media/shift-${scene.image}.png`} loading="lazy" width="1254" height="1254" alt={scene.alt} />
            <div className={styles.location}>
              <span dir="ltr">0{i + 1} / 03</span>{scene.place}
            </div>
            <time dateTime="14:17" dir="ltr">14:17</time>
          </div>
          <div className={styles.copy}>
            <h3>{scene.title}</h3>
            <p>{scene.lines.join(" ")}</p>
            <strong>{scene.punch}</strong>
          </div>
        </article>
      ))}
      </div>
      <div className={styles.bars} role="group" aria-label="בחירת סיפור">
        {scenes.map((scene, i) => (
          <button type="button" key={scene.image} aria-controls={scene.image}
            aria-label={scene.place} aria-pressed={active === i} onClick={() => selectScene(i)} />
        ))}
      </div>
    </section>
  );
}
