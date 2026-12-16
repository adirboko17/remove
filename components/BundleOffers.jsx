export default function BundleOffers({ quick = false }) {
  return (
    <div className={"offers"}>
      <button data-action={quick ? "event5" : "event21"} aria-pressed={"true"}>
        <span className={"pack7"} aria-hidden={"true"}>
          <svg viewBox={"0 0 260 240"}>
            <use
              href={"#unit7"}
              transform={
                "translate(87 130) rotate(-103) scale(0.44 0.44) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(174 115) rotate(-78) scale(0.44 -0.44) translate(-250 -140)"
              }
            />
          </svg>
        </span>
        <strong>{"זוג אחד"}</strong>
        <b>{"179 ₪"}</b>
        <small>
          <bdi className={"unit38"}>{"179 ₪ לזוג"}</bdi>
          למי שנועל את אותו הזוג כל יום
        </small>
      </button>
      <button data-action={quick ? "event6" : "event22"} aria-pressed={"false"}>
        <span className={"pack7"} aria-hidden={"true"}>
          <svg viewBox={"0 0 260 240"}>
            <use
              href={"#unit7"}
              transform={
                "translate(44 114) rotate(-101) scale(0.365 0.365) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(101 98) rotate(-85) scale(0.365 -0.365) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(161 142) rotate(-98) scale(0.365 0.365) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(216 127) rotate(-81) scale(0.365 -0.365) translate(-250 -140)"
              }
            />
          </svg>
        </span>
        <span className={"popular8"}>{"הבחירה שלנו"}</span>
        <strong>{"שני זוגות"}</strong>
        <b>{"299 ₪"}</b>
        <small>
          <bdi className={"unit38"}>{"149.50 ₪ לזוג"}</bdi>
          אחד לעבודה, אחד לסניקרס. מחליפים נעליים בלי להעביר רפידות.
        </small>
        <mark>הזוג השני ב־120 ₪ בלבד</mark>
      </button>
      <button data-action={quick ? "event7" : "event23"} aria-pressed={"false"}>
        <span className={"pack7"} aria-hidden={"true"}>
          <svg viewBox={"0 0 260 240"}>
            <use
              href={"#unit7"}
              transform={
                "translate(29 116) rotate(-99) scale(.36 0.36) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(65 102) rotate(-81) scale(.36 -0.36) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(111 138) rotate(-99) scale(.36 0.36) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(147 124) rotate(-81) scale(.36 -0.36) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(193 116) rotate(-99) scale(.36 0.36) translate(-250 -140)"
              }
            />
            <use
              href={"#unit7"}
              transform={
                "translate(229 102) rotate(-81) scale(.36 -0.36) translate(-250 -140)"
              }
            />
          </svg>
        </span>
        <strong>{"שלושה זוגות"}</strong>
        <b>{"399 ₪"}</b>
        <small>
          <bdi className={"unit38"}>{"133 ₪ לזוג"}</bdi>
          מתחלקים בבית. לכל אחד אפשר לבחור מידה משלו.
        </small>
        <mark>{"חוסכים 138 ₪"}</mark>
      </button>
    </div>
  );
}
