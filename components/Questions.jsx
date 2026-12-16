export default function Questions() {
  return (
    <section className={"faq"} id={"faq"}>
      <div>
        <span className={"tag"}>{"09 / FAQ"}</span>
        <h2>
          {"רגע לפני"}
          <br />
          <mark>{"שמזמינים"}</mark>
        </h2>
        <p className="faqIntro">משלוח, החזרה או מידה אחרת לכל זוג? כל התשובות לפני הבחירה.</p>
      </div>
      <div>
        <div className={"topics35"} role={"group"} aria-label={"נושאי השאלות"}>
          <button aria-controls="topic352" aria-pressed="true">משלוח והחזרה</button>
          <button aria-controls="topic350" aria-pressed="false">מידה ונעל</button>
          <button aria-controls="topic351" aria-pressed="false">המוצר</button>
        </div>
        <div className={"list35"} id={"topic352"}>
          <details name="questions352" id="delivery35">
            <summary>מתי המשלוח יגיע וכמה הוא עולה?</summary>
            <div className="answer35">
              <p>החנות עדיין בהכנה. זמני האספקה ועלות המשלוח יופיעו כאן לפני פתיחת ההזמנות.</p>
            </div>
          </details>
          <details name="questions352" id="returns35" open>
            <summary>{"אפשר להחזיר גם אחרי שהלכתי איתן?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "כן, כל עוד לא גזרתם את הרפידות. יש לכם 30 יום מיום המסירה לנסות אותן בשגרה שלכם. אם לא נוח, פנו אלינו בתוך התקופה והחזירו את הזוג לקבלת החזר מלא על מחירו."
                }
              </p>
              <a className={"act35"} href={"#trial32"}>
                {"לפרטי הניסיון ←"}
              </a>
            </div>
          </details>
          <details name={"questions352"}>
            <summary>{"אפשר לבחור מידות שונות באותה חבילה?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "כן. בחבילה של שניים או שלושה זוגות לחצו על ״מידות שונות״ ובחרו מידה לכל זוג בנפרד. אפשר לשנות את הבחירה לפני ההוספה לסל."
                }
              </p>
              <a className={"act35"} href={"#bundle26"}>
                {"לבחירת חבילה ←"}
              </a>
            </div>
          </details>
          <details name="questions352" id="service35">
            <summary>איך פונים לשירות ומי משלם על ההחזרה?</summary>
            <div className="answer35"><p>פרטי הקשר, אופן שליחת הזוג בחזרה ועלות המשלוח החוזר יפורסמו כאן לפני פתיחת ההזמנות.</p></div>
          </details>
        </div>
        <div className="list35" id="topic350" hidden>
          <details name={"questions350"} open>
            <summary>{"אני בין מידות. מה כדאי למדוד?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "מדדו את הרפידה מהנעל שאתם נועלים הכי הרבה. הניחו אותה על משטח ישר ומדדו מהעקב עד לקצה הרחוק ביותר."
                }
              </p>
              <p>
                {
                  "בסרטון תראו בדיוק איפה להניח את הסרגל. הזינו את האורך ותקבלו הצעה למידה עם ההפרש במילימטרים. ההצעה מבוססת על טבלת הספק שעדיין לא אימתנו במדידה פיזית."
                }
              </p>
              <button className={"act35"} data-action="event27">
                {"לסרטון ולבחירת מידה ←"}
              </button>
            </div>
          </details>
          <details name={"questions350"}>
            <summary>{"הנעל שלי כבר צמודה. זה יתאים?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "אם כבר עכשיו צפוף לאצבעות, עדיף לנסות בנעל מרווחת יותר. את SHIFT 01 מכניסים במקום הרפידה המקורית, ולכן חשוב שהיא תצא בקלות."
                }
              </p>
              <p>
                {
                  "עובי הרפידה עדיין לא אומת, כך שמידת הנעל לבדה לא מספיקה כדי לדעת כמה מקום יישאר."
                }
              </p>
              <button className={"act35"} data-action="event28">
                {"לבדיקת הנעליים שלי ←"}
              </button>
            </div>
          </details>
          <details name={"questions350"}>
            <summary>{"הרפידה ארוכה מדי. לגזור?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "חכו עם המספריים. הניחו את הרפידה המקורית על החדשה, יישרו את העקבים והשוו את האורך. אם החדשה מתקפלת בנעל, בדקו שוב את המידה."
                }
              </p>
              <p>
                {
                  "כדי לשמור על אפשרות ההחזרה במסגרת 30 ימי הניסיון, השאירו את הרפידות שלמות. גזירה גם לא תשנה את מיקום הקשת."
                }
              </p>
              <a className={"act35"} href={"#trial32"}>
                {"מה כדאי לבדוק לפני הגזירה? ←"}
              </a>
            </div>
          </details>
        </div>
        <div className={"list35"} id={"topic351"} hidden>
          <details name={"questions351"} open>
            <summary>{"מחליפים נעליים כל יום. צריך שני זוגות?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "אפשר להתחיל בזוג אחד ולהעביר אותו בין הנעליים, כל עוד בשתיהן הרפידה נשלפת ויש מספיק מקום לאורך, לרוחב ולגובה."
                }
              </p>
              <p>
                {
                  "עוברים מנעלי עבודה לסניקרס בכל ערב? עם שני זוגות אפשר להשאיר את הרפידות בכל נעל. החבילה עולה 299 ₪ וחוסכת 59 ₪ לעומת רכישת שני זוגות בנפרד."
                }
              </p>
              <a className={"act35"} href={"#bundle26"}>
                {"להשוואת החבילות ←"}
              </a>
            </div>
          </details>
          <details name={"questions351"}>
            <summary>{"הכריות האדומות עשויות מג׳ל?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "במפרט הרפידה מופיע פוליאוריטן (PU). הרכב הכריות האדומות עדיין לא אומת מול היצרן, ולכן אי אפשר לקבוע שהן מכילות ג׳ל."
                }
              </p>
            </div>
          </details>
          <details name={"questions351"}>
            <summary>{"האם הרפידות יעזרו גם לגב או ליציבה?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "SHIFT 01 מיועדת לנוחות בתוך הנעל. אין לנו ראיה שהדגם מתקן יציבה, מגן על הגב או מקל על כאבי גב תחתון."
                }
              </p>
              <p>
                <a href={"https://pubmed.ncbi.nlm.nih.gov/35429692/"}>
                  {"סקירת מחקרים על תנועה"}
                </a>
                {" · "}
                <a href={"https://pubmed.ncbi.nlm.nih.gov/36951154/"}>
                  {"המחקר על כאב גב"}
                </a>
                {" · "}
                <a
                  href={
                    "https://www.nice.org.uk/guidance/ng59/chapter/Recommendations#non-invasive-treatments-for-low-back-pain-and-sciatica"
                  }
                >
                  {"הנחיות NICE בסעיף 1.2.4"}
                </a>
              </p>
            </div>
          </details>
        </div>

      </div>
    </section>
  );
}
