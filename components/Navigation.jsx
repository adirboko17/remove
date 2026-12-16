export default function Navigation() {
  return (
    <nav>
      <button
        id={"toggle24"}
        aria-expanded={"false"}
        aria-controls={"menu24"}
        aria-label={"תפריט"}
      >
        <svg
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
        >
          <path d={"M2 5h20M2 12h20M2 19h14"} />
        </svg>
      </button>
      <div id={"menu24"} hidden>
        <a href={"#tech"}>{"איך זה עובד?"}</a>
        <a href={"#pair"}>{"הרפידות"}</a>
        <a href={"#faq"}>{"שאלות נפוצות"}</a>
      </div>
      <a href={"#"} aria-label={"ראשי"}>
        <svg
          xmlns={"http://www.w3.org/2000/svg"}
          viewBox={"0 0 656 235"}
          width={"656"}
          height={"235"}
          role={"img"}
          aria-label={"RE:MOVE"}
        >
          <defs>
            <clipPath id={"split"}>
              <path d={"M0 0H656V115H0ZM0 119H656V235H0Z"} />
            </clipPath>
          </defs>
          <g clipPath={"url(#split)"} fill={"#F6F3ED"} fillRule={"evenodd"}>
            <g transform={"translate(70 2) skewX(-16.7)"}>
              <path
                d={
                  "M0 0H54Q83 0 83 28V89Q83 111 65 115Q83 118 83 137V231H48V139Q48 131 40 131H34V231H0ZM34 30V98H41Q49 98 49 88V39Q49 30 42 30Z"
                }
              />
              <path
                transform={"translate(94)"}
                d={"M0 0H65V30H33V91H61V119H33V199H68V231H0Z"}
              />
              <path d={"M170 59H203V98H170ZM170 132H203V172H170Z"} />
              <path
                d={
                  "M216 0H253L270 114L285 0H329V231H296V93L280 231H260L248 93V231H216Z"
                }
              />
              <path
                transform={"translate(339)"}
                d={
                  "M0 36Q0 -1 41 -1Q82 -1 82 36V195Q82 232 41 232Q0 232 0 195ZM34 38V193Q34 202 41 202Q48 202 48 193V38Q48 29 41 29Q34 29 34 38Z"
                }
              />
              <path d={"M429 0H461L473 151L484 0H516L493 231H452Z"} />
              <path
                transform={"translate(521)"}
                d={"M0 0H65V30H33V91H61V119H33V199H68V231H0Z"}
              />
            </g>
          </g>
        </svg>
      </a>
      <div className={"links"}>
        <a href={"#tech"}>{"איך זה עובד?"}</a>
        <a href={"#pair"}>{"הרפידות"}</a>
        <button data-action="event1">{"מדריך מידות"}</button>
        <a href={"#faq"}>{"שאלות נפוצות"}</a>
      </div>
      <button className={"cart24"} data-action="event2">
        <svg
          className={"bag"}
          viewBox={"0 0 24 24"}
          aria-label={"הסל שלי"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.7"}
        >
          <path d={"M4 7H20L21 22H3Z M8 9V6A4 4 0 0 1 16 6V9"} />
        </svg>
        <span id={"count"}>{"0"}</span>
      </button>
    </nav>
  );
}
