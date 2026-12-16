export default function Footer() {
  return (
    <footer className="storeFooter">
      <div className="footerBrand">
      <svg
        xmlns={"http://www.w3.org/2000/svg"}
        viewBox={"0 0 656 235"}
        width={"656"}
        height={"235"}
        role={"img"}
        aria-label={"RE:MOVE"}
      >
        <defs>
          <clipPath id={"footerSplit"}>
            <path d={"M0 0H656V115H0ZM0 119H656V235H0Z"} />
          </clipPath>
        </defs>
        <g clipPath={"url(#footerSplit)"} fill={"#F6F3ED"} fillRule={"evenodd"}>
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
      <a href={"#"}>{"חזרה למעלה ↑"}</a>
      </div>
      <div className="footerLinks">
        <div><strong>לבחור רפידות</strong>
          <a href="#bundle26">חבילות ומחירים</a>
          <a href="#check">התאמה ומידה</a>
          <a href="#film">איך מחליפים רפידה?</a>
        </div>
        <div><strong>שירות ועזרה</strong>
          <a href="#delivery35">משלוחים</a>
          <a href="#returns35">ניסיון והחזרות</a>
          <a href="#service35">שירות לקוחות</a>
          <a href="#faq">שאלות נפוצות</a>
        </div>
      </div>
      <small dir="ltr">© RE:MOVE · SHIFT 01</small>
    </footer>
  );
}
