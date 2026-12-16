import { ReviewStrip } from "./Reviews";
export default function Hero() {
  return (
    <section className={"hero"}>
      <div className={"copy"}>
        <div className={"eyebrow"}>{"RE:MOVE   /   SHIFT 01"}</div>
        <h1>
          {"אולי בכלל לא צריך "}
          <br />
          <em>{"להחליף נעליים?"}</em>
        </h1>
        <p className="heroIntro">בבוקר הנעליים נוחות, אבל בסוף המשמרת רק בא לך לחלוץ אותן? שווה לבדוק מה יש בפנים.</p>
        <p className="heroProduct"><bdi>SHIFT 01</bdi> מחליפה את הרפידה הנשלפת בנעליים שלך ומוסיפה ריכוך בעקב ובקדמת כף הרגל.</p>
        <strong className="heroPromise">כי גם אחרי העבודה יש לך חיים.</strong>
        <ul className="heroPoints">
          <li><svg viewBox="0 0 28 28"><ellipse cx="14" cy="8" rx="8" ry="5"/><circle cx="14" cy="21" r="4"/></svg>ריכוך בשתי נקודות</li>
          <li><svg viewBox="0 0 28 28"><path d="M2 19C10 19 7 8 15 8S20 19 26 19M14 24V14m-4 4 4-4 4 4"/></svg>תמיכה בקשת</li>
          <li><svg viewBox="0 0 28 28"><path d="M14 2 4 6v7q0 8 10 13 10-5 10-13V6Z M9 13l4 4 6-7"/></svg>30 ימי ניסיון</li>
        </ul>
        <ReviewStrip id="mini37Top" />
        <div className={"ctarow"} hidden>
          <a className={"cta pick14"} href={"#bundle26"}>
            <svg
              className={"duo14"}
              aria-hidden={"true"}
              viewBox={"0 0 260 240"}
            >
              <use
                href={"#unit7"}
                transform={
                  "translate(88 126) rotate(-89) scale(.455 .455) translate(-250 -140)"
                }
              />
              <use
                href={"#unit7"}
                transform={
                  "translate(170 119) rotate(-61) scale(.455 -.455) translate(-250 -140)"
                }
              />
            </svg>
            <b>{"לבחירת חבילה · מ־179 ₪"}</b>
            <span aria-hidden={"true"}>{"←"}</span>
          </a>
        </div>
      </div>
      <div
        className={"visual"}
        role={"region"}
        aria-label={"גלריית תמונות המוצר"}
      >
        <div
          className={"track10"}
          dir={"ltr"}
          tabIndex={"0"}
          aria-label={"החליקו בין תמונות המוצר"}
        >
          <div className={"frame11"}>
            <video
              muted
              loop
              playsInline
              preload={"metadata"}
              autoPlay
              id={"galleryFilm"}
              poster={"/media/b60bb638356f.jpeg"}
              src={"/media/869e0a70d6a0.mp4"}
              aria-label={"פירוק הרפידה בתלת ממד"}
            />
          </div>
          <img
            draggable={"false"}
            alt={"שני צדי רפידות RE:MOVE במבט מלמעלה"}
            src={"/media/e643ef643adc.webp"}
          />
          <img
            draggable={"false"}
            alt={"תקריב של עקב הרפידה והבד"}
            src={"/media/78edbf1cf0d9.webp"}
          />
          <img
            draggable={"false"}
            alt={"רפידות SHIFT 01 בזווית צד"}
            src={"/media/f37438e36273.webp"}
          />
          <img
            id={"heroimg"}
            data-shot={"0"}
            alt={"רפידת SHIFT 01 מעל נעל יומיומית"}
            src={"/media/46d2962d9b00.webp"}
          />
          <img id={"case10"} alt={"זוג הרפידות ואריזת המותג"} />
        </div>
        <div className={"nav10"} dir={"ltr"}>
          <button aria-label={"לתמונה הקודמת"} data-action="event3">
            {"←"}
          </button>
          <div id={"mini10"} />
          <button aria-label={"לתמונה הבאה"} data-action="event4">
            {"→"}
          </button>
        </div>
      </div>
    </section>
  );
}
