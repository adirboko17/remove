import styles from "./AfterWork.module.css";

export default function DayStories() {
  return (
    <section id="insideShoe" className={styles.story} aria-labelledby="game-title">
      <div className={styles.imagine}><h2>עכשיו דמיינו ערב כזה.</h2><p>אותה משמרת. אותו ילד. אותו כדור.<br />והפעם, כשהוא שואל אם יוצאים לשחק, אתם עונים ״יאללה, בוא״.</p></div>
      <div className={styles.photo}>
        <img src="/media/game-1912-v2.webp" width="1254" height="1254" loading="lazy"
          alt="הילד מסתובב בחיוך אל אבא עם הכדור בידיו במגרש הדשא" />
        <time dateTime="19:12" dir="ltr">19:12</time>
      </div>
      <div className={styles.copy} id="game-copy">
        <h2 id="game-title">״אבא, עולים הביתה?״</h2>
        <p>הוא כבר עם הכדור ביד, בדרך החוצה מהמגרש.</p>
        <p>״רגע,״ אני קורא לו. ״עוד חמש דקות, חיים שלי.״</p>
        <p>הוא מסתובב אליי עם חיוך ענק. ״אז הפעם אתה בשער!״</p>
        <strong>לפני ארבעים דקות ביקשתי עוד חמש דקות על הספה.<br />
          <b>עכשיו אני רוצה עוד חמש דקות איתו.</b>
        </strong>
        <div className={styles.evening}>
          <p>אולי אצלכם זה קפה עם החברים או סיבוב אחרי ארוחת הערב.</p>
          <p><b>מה הייתם רוצים להספיק הערב?</b></p>
          <a href="#bundle26">לבחירת חבילת <bdi>SHIFT 01</bdi> <span aria-hidden="true">←</span></a>
        </div>
      </div>
    </section>
  );
}
