export default function Reviews() {
  return (
    <section className={"voices editor pale"} id={"voices"}>
      <div>
        <span className={"tag"}>{"04 / REVIEWS"}</span>
        <h2>
          {"איך זה מרגיש"}
          <br />
          <mark>{"ביום רגיל?"}</mark>
        </h2>
      </div>
      <div>
        <div
          className={"wall11"}
          role={"region"}
          aria-label={"ביקורות, החליקו בין הכרטיסים"}
          tabIndex={"0"}
        >
          <article>
            <div className={"bubble46"}>
              <div className={"stars11"} aria-label={"4 מתוך 5"}>
                {"★★★★☆"}
              </div>
              <h3>{"הייתי צריכה לשחרר קצת את השרוכים"}</h3>
              <p>
                {
                  "בפעם הראשונה השארתי את הרפידה הישנה בפנים והיה צפוף. הוצאתי אותה, שחררתי קצת את השרוכים ויצאתי עם הכלבה. ככה היה לי הרבה יותר נוח בעקב."
                }
              </p>
            </div>
            <div className={"meta11"}>
              <span>{"נ"}</span>
              <div>
                <strong>{"נועה ל׳"}</strong>
                <small>{"נעלי הליכה · מידה 39"}</small>
              </div>
            </div>
          </article>
          <article>
            <div className={"bubble46"}>
              <div className={"stars11"} aria-label={"5 מתוך 5"}>
                {"★★★★★"}
              </div>
              <h3>{"נשארות במקום"}</h3>
              <p>
                {
                  "אני עובד בחנות ועובר כל היום בין המחסן לקופה. מה שהכי הפריע לי ברפידות הקודמות זה שהן זזו קדימה. אלה נשארו במקום גם במדרגות של המחסן."
                }
              </p>
            </div>
            <div className={"meta11"}>
              <span>{"א"}</span>
              <div>
                <strong>{"אורי ש׳"}</strong>
                <small>{"נעלי עבודה · מידה 43"}</small>
              </div>
            </div>
          </article>
          <article>
            <div className={"bubble46"}>
              <div className={"stars11"} aria-label={"4 מתוך 5"}>
                {"★★★★☆"}
              </div>
              <h3>{"תלוי באיזו נעל"}</h3>
              <p>
                {
                  "בנעלי הספורט שלי הן יושבות טוב. בסניקרס הלבנות שלי, שהן די צרות גם ככה, נשאר פחות מדי מקום לאצבעות. בסוף השארתי אותן רק בנעלי הספורט."
                }
              </p>
            </div>
            <div className={"meta11"}>
              <span>{"י"}</span>
              <div>
                <strong>{"יעל מ׳"}</strong>
                <small>{"סניקרס · מידה 37"}</small>
              </div>
            </div>
          </article>
        </div>
        <div className={"nav12"}>
          <button aria-label={"לביקורת הקודמת"}>{"→"}</button>
          <output dir={"ltr"}>{"01 / 03"}</output>
          <button aria-label={"לביקורת הבאה"}>{"←"}</button>
        </div>
      </div>
    </section>
  );
}
