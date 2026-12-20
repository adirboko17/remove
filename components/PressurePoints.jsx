import styles from "./PressurePoints.module.css";

const points = [
  ["heel", "בעקב", "כשכל דריכה כבר מורגשת."],
  ["arch", "בקשת כף הרגל", "כשאחרי כמה שעות רק מחפשים איפה לשבת."],
  ["forefoot", "בקדמת כף הרגל", "כשהלחץ מצטבר ממש מתחת לאצבעות."],
  ["legs", "ברגליים", "כשהיום עוד לא נגמר, אבל הרגליים כבר כן."],
];

export default function PressurePoints() {
  return (
    <section id="pressure" className={styles.points} aria-labelledby="pressure-title">
      <h2 id="pressure-title">איפה אתם <em>מרגישים את זה?</em></h2>
      <ul>
        {points.map(([image, title, text]) => (
          <li key={image}>
            <img src={`/media/pressure-${image}.webp`} alt="" width="720" height="480" loading="lazy" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
