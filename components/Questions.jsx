export default function Questions() {
  return (
    <section className={"faq"} id={"faq"}>
      <div>
        <span className={"tag"}>{"09 / FAQ"}</span>
        <h2>
          {"מה עוד חשוב לך"}
          <br />
          <mark>{"לדעת לפני הבחירה?"}</mark>
        </h2>
      </div>
      <div>
        <div className={"topics35"} role={"group"} aria-label={"נושאי השאלות"}>
          <button aria-controls={"topic350"} aria-pressed={"true"}>
            {"התאמה ומידה"}
          </button>
          <button aria-controls={"topic351"} aria-pressed={"false"}>
            {"נוחות וריפוד"}
          </button>
          <button aria-controls={"topic352"} aria-pressed={"false"}>
            {"ניסיון והזמנה"}
          </button>
        </div>
        <div className={"list35"} id={"topic350"}>
          <details name={"questions350"} open>
            <summary>{"אני בין שתי מידות. איך בוחרים?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "גם כשעל שתי נעליים כתוב 42, האורך בפנים יכול להיות שונה. הוציאו את הרפידה מהזוג שבו תרצו ללכת ומדדו אותה מהעקב עד הקצה הארוך ביותר."
                }
              </p>
              <p>
                {
                  "נשווה את האורך לטבלת הספק ונציג גם את ההפרש במילימטרים. לפני הבחירה בדקו שהרוחב והגובה מתאימים. טבלת הספק טרם אומתה במדידה פיזית."
                }
              </p>
              <button className={"act35"} data-action="event27">
                {"למדידת הרפידה שלי ←"}
              </button>
            </div>
          </details>
          <details name={"questions350"}>
            <summary>{"הנעל כבר צמודה. יהיה לי מקום?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "את SHIFT 01 מכניסים במקום הרפידה המקורית. אם הרפידה מחוברת לנעל, נסו זוג אחר עם רפידה נשלפת."
                }
              </p>
              <p>
                {
                  "עדיין אין לנו נתוני עובי מאומתים לעקב ולקדמת כף הרגל. אם גם עכשיו צפוף לאצבעות, כדאי לחכות לנתונים האלה."
                }
              </p>
              <button className={"act35"} data-action="event28">
                {"לבדיקת הנעליים שלי ←"}
              </button>
            </div>
          </details>
          <details name={"questions350"}>
            <summary>{"אפשר להעביר זוג אחד בין נעליים?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "כן, אם בשתי הנעליים הרפידה המקורית נשלפת והאורך, הרוחב והגובה מתאימים. בדקו כל נעל בנפרד לפני שגוזרים."
                }
              </p>
              <p>
                {
                  "אם שני הזוגות מתאימים, אפשר להתחיל עם זוג רפידות אחד. זוג נוסף חוסך את ההחלפה בכל פעם שמחליפים נעליים."
                }
              </p>
              <a className={"act35"} href={"#film"}>
                {"כך מחליפים רפידה ←"}
              </a>
            </div>
          </details>
          <details name={"questions350"}>
            <summary>{"מה עושים אם הרפידה קצת ארוכה?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "הניחו את הרפידה המקורית על החדשה ויישרו את העקבים. אם הוראות הדגם מאפשרות זאת, קצרו מעט בקצה הקדמי לפי הסימונים."
                }
              </p>
              <p>
                {
                  "גזירה משנה רק את האורך. לפי תנאי הניסיון, גזירה מבטלת את האפשרות להחזיר את הרפידות."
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
            <summary>{"מה ארגיש כשאדרוך על הרפידה?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "הרעיון הוא לרכך את המגע בשתי נקודות שונות בצעד. אחת הכריות נמצאת מתחת לעקב, והשנייה מתחת לקדמת כף הרגל, באזור שממנו דוחפים את הגוף קדימה."
                }
              </p>
              <p>{"תחושת הרכות תלויה גם בנעל ובמקום שנשאר בה לכף הרגל."}</p>
              <a className={"act35"} href={"#exploded"}>
                {"לראות איפה הכריות יושבות ←"}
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
            <summary>{"כבר ניסיתי רפידות והן לחצו. מה הפעם?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "אם הרגשת לחץ בקשת, כדאי לבדוק היכן הקימור פוגש את כף הרגל. אם דווקא האצבעות הרגישו צפופות, כדאי לבדוק כמה מקום נשאר מעליהן."
                }
              </p>
              <a className={"act35"} href={"#again34"}>
                {"מה הפריע לי בפעם הקודמת? ←"}
              </a>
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
        <div className={"list35"} id={"topic352"} hidden>
          <details name={"questions352"} open>
            <summary>{"אפשר להחזיר גם אחרי שהלכתי איתן?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "לפי תנאי הניסיון, כן. אפשר לנסות את הרפידות במשך 30 יום מהמסירה, לפנות אלינו בתוך התקופה ולהחזיר את הזוג לקבלת החזר מלא על מחירו, בתנאי שלא נגזר."
                }
              </p>
              <a className={"act35"} href={"#trial32"}>
                {"לכל פרטי הניסיון ←"}
              </a>
            </div>
          </details>
          <details name={"questions352"}>
            <summary>{"אפשר לבחור מידות שונות באותה חבילה?"}</summary>
            <div className={"answer35"}>
              <p>
                {
                  "כן. בחבילה של שניים או שלושה זוגות בוחרים ״מידות שונות״ ומסמנים מידה לכל זוג. אם הגעתם מבדיקת ההתאמה, ההמלצה תופיע בזוג הראשון וניתן לשנות אותה."
                }
              </p>
              <a className={"act35"} href={"#bundle26"}>
                {"לבחירת חבילה ←"}
              </a>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
