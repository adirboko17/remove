export default function QuickPurchase() {
  return (
    <section
      className={"product"}
      id={"pairTop"}
      aria-label={"בחירת חבילה ומידה"}
    >
      <div className={"copy"} id={"quick55"}>
        <h2>{"איזו חבילה מתאימה לך?"}</h2>
        <div id={"fitNote34Top"} role={"status"} hidden />
        <div className={"offers"}>
          <button data-action="event5" aria-pressed={"true"}>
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
              {"לנעליים האהובות עליך"}
            </small>
          </button>
          <button data-action="event6" aria-pressed={"false"}>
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
            <span className={"popular8"}>{"★ הכי פופולרי"}</span>
            <strong>{"שני זוגות"}</strong>
            <b>{"299 ₪"}</b>
            <small>
              <bdi className={"unit38"}>{"149.50 ₪ לזוג"}</bdi>
              {"זוג לעבודה וזוג להליכה"}
            </small>
            <mark>{"חיסכון של 59 ₪"}</mark>
          </button>
          <button data-action="event7" aria-pressed={"false"}>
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
              {"לשלושה זוגות נעליים או למשפחה"}
            </small>
            <mark>{"חיסכון של 138 ₪"}</mark>
          </button>
        </div>
        <div className={"row"}>
          <b>{"בחירת מידה"}</b>
          <button className={"text"} data-action="event8">
            {"השוואת אורכים"}
          </button>
        </div>
        <div id={"mode11Top"}>
          <button data-action="event9">{"מידה אחת לכולם"}</button>
          <button data-action="event10">{"מידות שונות"}</button>
        </div>
        <div id={"shared11Top"} />
        <div id={"separate11Top"} hidden />
        <div id={"hintTop"} aria-live={"polite"} />
        <button className={"cta"} id={"addTop"} disabled>
          {"הוספה לסל · 179 ₪"}
        </button>
        <a className={"try55"} href={"#trial32"}>
          <svg
            width={"21"}
            height={"21"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            aria-hidden={"true"}
          >
            <path d={"M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM8 12l3 3 5-6"} />
          </svg>
          {"30 ימי ניסיון מהמסירה "}
          <span>{"לתנאים ←"}</span>
        </a>
      </div>
    </section>
  );
}
