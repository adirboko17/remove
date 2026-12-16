export default function CushionZones() {
  return (
    <section id={"exploded"} className={"zones44"}>
      <div id={"tech"}>
        <span className={"tag"}>{"SHIFT 01 / 03"}</span>
        <h2>
          {"מה יש בין הרגל"}
          <br />
          <em>{"לבין הרצפה?"}</em>
        </h2>
        <p>{"לחצו על מספר כדי לראות את האזור מקרוב."}</p>
        <div className={"map"}>
          <img
            alt={"מבט על תחתית הרפידה עם כריות העקב וקדמת כף הרגל"}
            id={"detail"}
            src={"/media/27571538789f.jpeg"}
          />
          <button
            className={"spot"}
            style={{ left: "17%" }}
            aria-labelledby={"f0"}
            aria-pressed={"true"}
            data-action="event14"
          >
            {"01"}
          </button>
          <button
            className={"spot"}
            style={{ left: "43%" }}
            aria-labelledby={"f1"}
            aria-pressed={"false"}
            data-action="event15"
          >
            {"02"}
          </button>
          <button
            className={"spot"}
            style={{ left: "66%" }}
            aria-labelledby={"f2"}
            aria-pressed={"false"}
            data-action="event16"
          >
            {"03"}
          </button>
        </div>
      </div>
      <div className={"rows44"}>
        <div id={"row440"} className={"row44 lit44"}>
          <video
            id={"press41"}
            muted
            playsInline
            loop
            preload={"metadata"}
            aria-label={"לחיצה ושחרור של כרית העקב האדומה"}
            poster={"/media/e9e70447baba.jpeg"}
            src={"/media/743fddbdb62e.mp4"}
          />
          <div>
            <h3 id={"f0"}>
              <span>{"01"}</span>
              {"כרית העקב"}
            </h3>
            <p>
              {
                "כשהעקב פוגש את הקרקע, הכרית העגולה מוסיפה שכבת ריפוד בין העקב לנעל."
              }
            </p>
          </div>
        </div>
        <div id={"row441"} className={"row44"}>
          <video
            muted
            playsInline
            loop
            preload={"metadata"}
            aria-label={"תמיכה בקשת"}
            poster={"/media/042a26acae19.jpeg"}
            src={"/media/09dbf7b29d16.mp4"}
          />
          <div>
            <h3 id={"f1"}>
              <span>{"02"}</span>
              {"תמיכה בקשת"}
            </h3>
            <p>
              {
                "הקימור באמצע הרפידה נועד לתמוך בקשת כף הרגל. הוא אמור להרגיש נוח, בלי לחץ נקודתי."
              }
            </p>
          </div>
        </div>
        <div id={"row442"} className={"row44"}>
          <video
            muted
            playsInline
            loop
            preload={"metadata"}
            aria-label={"ריפוד קדמי"}
            poster={"/media/6179a8f6456c.jpeg"}
            src={"/media/8f158d65fbc5.mp4"}
          />
          <div>
            <h3 id={"f2"}>
              <span>{"03"}</span>
              {"ריפוד קדמי"}
            </h3>
            <p>
              {
                "כשהעקב מתרומם לצעד הבא, הכרית הרחבה מרככת את המגע מתחת לכריות כף הרגל."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
