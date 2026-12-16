export default function SizePicker() {
  return (
    <dialog id={"picker47"} aria-labelledby={"who47"}>
      <div>
        <button className={"close47"} aria-label={"סגירה"} data-action="event0">
          {"×"}
        </button>
        <h3 id={"who47"} />
        <p id={"example49"}>
          {"נועלים "}
          <b>{"42"}</b>
          {"? בחרו בטווח "}
          <bdi dir={"ltr"}>{"41–43"}</bdi>
          {"."}
        </p>
        <div className={"legend47"}>
          <i />
          <span>
            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
              <path
                d={
                  "M2 15V8l2-2q4 5 8 1l4 5 5 2q2 1 1 5H3q-1 0-1-1zM2 16h20M14 10l-2 2m5 0-2 2"
                }
              />
            </svg>
            {"מידת נעל "}
            <bdi>{"EU"}</bdi>
          </span>
          <span>
            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
              <rect x={"1.5"} y={"7"} width={"21"} height={"10"} rx={"2"} />
              <path d={"M6 7v5m4-5v3m4-3v5m4-5v3"} />
            </svg>
            {"אורך לפני גזירה"}
          </span>
        </div>
        <div className={"list47"} />
        <button id={"help48"} type={"button"} aria-haspopup={"dialog"}>
          <span>
            {"לא בטוחים במידה שלכם?"}
            <small>{"לבדיקת התאמה לפי הנעל שלכם"}</small>
          </span>
          <b aria-hidden={"true"}>{"←"}</b>
        </button>
      </div>
    </dialog>
  );
}
