import styles from "./AfterWork.module.css";

export default function AfterWork() {
  return (
    <>
      <section id="after-work" aria-labelledby="after-title" className={styles.story}>
        <div className={styles.photo}>
          <img src="/media/home-1832-v3.webp" width="1254" height="1254" loading="lazy"
            alt="ילד אוחז בכדור בשתי ידיים ומחכה לתשובה מאבא שעל הספה" />
          <time dateTime="18:32" dir="ltr">18:32</time>
        </div>
        <div className={styles.copy}>
          <h2 id="after-title">״אבא, יוצאים לשחק?״</h2>
          <p>״עוד חמש דקות, חיים שלי.״</p>
          <p>גם אתמול אמרתי לו את זה.</p>
          <p>כל המשמרת חשבתי על המשחק שלנו. הוא כבר עם הנעליים והכדור, ואני עוד על הספה, מנסה לשכנע את עצמי לקום.</p>
          <strong>אחרי תשע שעות על הרגליים,<br />כל הגוף שלי גמור.</strong>
          <p className={styles.summary}>את הסידורים דחיתי למחר. לחברים כתבתי ״בפעם הבאה״.</p>
          <p>אבל לו? <b>ממש בא לי להגיד ״יאללה, בוא״.</b></p>
        </div>
      </section>
      <section className={styles.discovery} id="discovery" aria-labelledby="discovery-title">
        <div className={styles.moment}>
          <div className={styles.clock}><time dateTime="18:37" dir="ltr">18:37</time>חמש דקות אחר כך</div>
          <h2 id="discovery-title">״אבא, עברו חמש דקות.״</h2>
          <p>הוא צדק. קמתי מהספה ונעלתי נעל אחת. בשנייה הרגשתי משהו מקופל מתחת לעקב.</p>
          <p>הכנסתי יד ליישר את הרפידה, והיא יצאה בשלמותה.</p>
          <p>כבר שבוע אני מחפש נעליים חדשות, ופתאום, עם הרפידה ביד, חשבתי לעצמי…</p>
          <strong>אם אני אוהב את הנעליים שלי,<br /> <em>למה לא להחליף רק אותה?</em></strong>
        </div>
        <div className={styles.reveal}>
          <div className={styles.stage} dir="ltr">
            <span>SHIFT 01</span>
            <svg viewBox="0 0 500 281" role="img" aria-label="רפידת SHIFT 01 עם שתי כריות ריפוד אדומות בעקב ובקדמת כף הרגל">
              <use href="#unit7" />
            </svg>
          </div>
          <h3>עוד ריכוך בנעליים שכבר יש לכם.</h3>
          <p>הרפידה בנעל שלכם נשלפת? <bdi>SHIFT 01</bdi> נכנסת במקומה. כרית אחת מרככת את המגע בעקב, השנייה מרפדת את קדמת כף הרגל, וביניהן קימור שתומך בקשת.</p>
          <a href="#compare">מה ההבדל מרפידה שטוחה? <span aria-hidden="true">↓</span></a>
        </div>
      </section>
    </>
  );
}
