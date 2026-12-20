import styles from "./AfterWork.module.css";

export function Evening() {
  return (
    <section id="evening" className={styles.evening} aria-labelledby="evening-title">
      <div>
        <h2 id="evening-title">זוכרים איך הנעליים מרגישות <mark>בבוקר?</mark></h2>
        <p>כשאתם יוצאים מהבית, הולכים לרכב, עולים במדרגות ומגיעים לעבודה בלי לחשוב אפילו לרגע על כפות הרגליים שלכם.</p>
      </div>
      <div>
        <p className={styles.turn}>עכשיו תדמיינו שככה הייתם מרגישים גם בדרך הביתה.</p>
        <p>שנשאר לכם כוח לצאת עם הילדים, לפגוש חברים או לקפוץ לסידורים שתכננתם.</p>
        <strong>ושהדבר היחיד שקובע מה תעשו הערב הוא מה שמתחשק לכם לעשות.</strong>
        <a href="#bundle26">לבחירת הרפידות שלי <span aria-hidden="true">←</span></a>
      </div>
    </section>
  );
}

export default function AfterWork() {
  return (
    <>
      <section id="after-work" className={styles.habit} aria-labelledby="habit-title">
        <div>
          <h2 id="habit-title">באיזשהו שלב פשוט <mark>מתרגלים לזה.</mark></h2>
          <ol className={styles.hours}>
            <li><time dir="ltr">14:17</time><span>כבר כואב לעמוד. מעבירים משקל מרגל לרגל.</span></li>
            <li><time dir="ltr">16:30</time><span>מתפנה כיסא? אפילו שתי דקות בישיבה זה משהו.</span></li>
            <li><time dir="ltr">18:00</time><span>מגיעים הביתה. עוד לפני שמניחים את התיק, הנעליים כבר בחוץ.</span></li>
          </ol>
        </div>
        <div>
          <strong>ובבוקר? עוד יום כזה.</strong>
          <p>אחרי כמה משמרות כאלה קל לחשוב שככה זה כשעובדים על הרגליים.</p>
          <p className={styles.question}>אבל רגע, מתי בפעם האחרונה ניסיתם לעשות משהו בנוגע לזה?</p>
        </div>
      </section>
      <section className={styles.discovery} id="discovery" aria-labelledby="discovery-title">
        <div className={styles.moment}>
          <h2 id="discovery-title">יכול להיות שכבר ניסיתם.</h2>
          <p>אולי הוצאתם כמה מאות שקלים על נעליים שהיו ממש נוחות בחנות. אחרי שש שעות בעבודה, שוב אותו לחץ בעקבים.</p>
          <div className={styles.shoe}>
            <img src="/media/10d9eb172860.jpeg" alt="יד מרימה בעדינות את שפת הרפידה בצד העקב" loading="lazy" />
          </div>
          <p>לפני שמחפשים את הזוג הבא, תסתכלו רגע בתוך הנעל. אם הרפידה נשלפת בקלות, הוציאו אותה.</p>
          <p className={styles.question}>כמה ריפוד באמת יש שם?</p>
        </div>
        <div id="shift-01" className={styles.reveal}>
          <div className={styles.stage} dir="ltr">
            <span>SHIFT 01</span>
            <svg viewBox="0 0 500 281" role="img" aria-label="רפידת SHIFT 01 עם שתי כריות ריפוד אדומות בעקב ובקדמת כף הרגל">
              <use href="#unit7" />
            </svg>
          </div>
          <h3>נעים להכיר, <bdi>SHIFT 01</bdi></h3>
          <p>רפידה לימים ארוכים על הרגליים.</p>
          <div className={styles.specs}>
            <div>
              <svg viewBox="0 0 48 30" aria-hidden="true">
                <path d="M2 13q20 9 44 0M2 21q20 9 44 0M24 1v12m-5-5 5 5 5-5" />
              </svg>
              ריכוך בעקב<br />ובקדמת כף הרגל
            </div>
            <div>
              <svg viewBox="0 0 48 30" aria-hidden="true">
                <path d="M2 20C16 20 13 6 24 6S33 20 46 20M24 29V15m-5 5 5-5 5 5" />
              </svg>
              תמיכה בקשת<br />גם בעמידה
            </div>
          </div>
          <strong>וכל זה בתוך הנעליים<br /><em>שאתם כבר אוהבים.</em></strong>
        </div>
      </section>
    </>
  );
}
