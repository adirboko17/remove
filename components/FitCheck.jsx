export default function FitCheck() {
  return (
    <section className={"check"} id={"check"}>
      <div className={"intro"}>
        <span className={"eyebrow"}>{"SHIFT 01 / FIT"}</span>
        <div className={"art31"} aria-hidden={"true"}>
          <svg className={"duo14"} aria-hidden={"true"} viewBox={"0 0 260 240"}>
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
        </div>
        <h2>זה יתאים<br /><em>לנעל שלי?</em></h2>
        <p>כל מה שצריך זה את הנעליים שלכם וסרגל. בסרטון נראה בדיוק איך למדוד.</p>
      </div>
      <div className="fitPlan">
        <ol>
          <li>בודקים שהרפידה נשלפת</li>
          <li>מוודאים שיש מקום לאצבעות</li>
          <li>משווים את האורך לטבלת המידות</li>
        </ol>
      <button
        className={"fitLaunch"}
        data-action="event18"
        aria-haspopup={"dialog"}
      >
        <svg
          width={"34"}
          height={"34"}
          viewBox={"0 0 32 32"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"2"}
        >
          <path
            d={"M2 22L22 2L30 10L10 30Z M7 17l4 4m0-8l3 3m1-7l4 4m0-8l3 3"}
          />
        </svg>
        {"לבדיקת הנעל והמידה"}
        <span>{"←"}</span>
      </button>
        <p>אפשר לסמן את המידה המומלצת בחבילה ולשנות אותה בהמשך.</p>
      </div>
    </section>
  );
}
