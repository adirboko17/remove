export default function DayStories() {
  return (
    <section id={"insideShoe"}>
      <div className={"lead28"}>
        <span className={"tag"}>{"01 / YOUR DAY"}</span>
        <h2>
          {"יש לך עוד תוכניות."}
          <br />
          <mark>{"ולרגליים?"}</mark>
        </h2>
        <p>{"מתי הכי מתחשק לך לחלוץ את הנעליים?"}</p>
        <div className={"moments"}>
          <button
            aria-controls={"story"}
            aria-pressed={"true"}
            data-action="event11"
          >
            {"אחרי העבודה"}
          </button>
          <button
            aria-controls={"story"}
            aria-pressed={"false"}
            data-action="event12"
          >
            {"עם הילדים"}
          </button>
          <button
            aria-controls={"story"}
            aria-pressed={"false"}
            data-action="event13"
          >
            {"בחופשה"}
          </button>
        </div>
      </div>
      <div id={"story"} aria-live={"polite"} aria-atomic={"true"}>
        <div className={"shot28"}>
          <img alt={""} src={"/media/637ca6734763.webp"} />
          <time dir={"ltr"} />
        </div>
        <div className={"words28"}>
          <h3 />
          <p />
          <strong />
        </div>
      </div>
      <div className={"bridge28"}>
        <p>
          {"רפידות "}
          <bdi>{"SHIFT 01"}</bdi>
          {
            " מוסיפות ריכוך בעקב ובקדמת כף הרגל, בלי להחליף את הנעליים האהובות עליך."
          }
        </p>
        <a href={"#compare"}>{"איך זה נראה בתוך הנעל? ↓"}</a>
      </div>
    </section>
  );
}
