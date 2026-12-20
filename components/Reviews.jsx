export const reviews = [
  {
    name: "אורי ש׳", context: "נעלי עבודה · מידה 43", rating: 5,
    topic: "משמרת על הרגליים", title: "משמרת שלמה בלי לסדר את הרפידה",
    text: "בחנות אני עולה ויורד במדרגות בין הקופה למחסן. ברפידות הקודמות הייתי מרגיש שהן זוחלות קדימה. עם אלה סיימתי משמרת בלי לעצור לסדר אותן.",
    excerpt: "עם אלה סיימתי משמרת בלי לעצור לסדר אותן."
  },
  {
    name: "נועה ל׳", context: "נעלי הליכה · מידה 39", rating: 4,
    topic: "מקום בנעל", title: "בהתחלה היה לי צפוף",
    text: "השארתי את הרפידה הישנה בפנים. כשהוצאתי אותה ושחררתי קצת את השרוכים, יצאתי לסיבוב עם הכלבה. ככה היה לי הרבה יותר נוח בעקב.",
    excerpt: "כשהוצאתי את הרפידה הישנה ושחררתי קצת את השרוכים היה לי נוח יותר בעקב."
  },
  {
    name: "יעל מ׳", context: "סניקרס · מידה 37", rating: 4,
    topic: "נעליים צרות", title: "אותה מידה, שתי נעליים שונות",
    text: "בסניקרס הלבנות שלי, שגם ככה צרות, נשאר לי מעט מדי מקום לאצבעות. בנעלי הספורט שלי הן יושבות טוב. בסוף השארתי אותן שם.",
    excerpt: "בסניקרס הצרות היה לי צפוף. בנעלי הספורט שלי הן יושבות טוב."
  }
];

function Rating({ rating }) {
  return <div className="reviewRating">
    <span className="stars11" dir="ltr" aria-label={rating + " מתוך 5"}>{"★".repeat(rating) + "☆".repeat(5-rating)}</span>
    <small>ביקורת לדוגמה</small>
  </div>;
}

export function ReviewStrip({ id }) {
  return <div id={id} role="region" aria-label="ביקורות לדוגמה">
    <div className="strip37" tabIndex={0}>
      {reviews.map(review => <div className="quote37" key={review.name}>
        <Rating rating={review.rating} />
        <p>{review.excerpt}</p>
      </div>)}
    </div>
  </div>;
}

export default function Reviews() {
  return (
    <section className="voices editor pale" id="voices" aria-labelledby="reviews-title">
      <div>
        <span className="tag">05 / REVIEWS</span>
        <h2 id="reviews-title">ואיך זה מרגיש<br /><mark>בנעליים כמו שלי?</mark></h2>
        <p>יום שלם בין הקופה למחסן או סיבוב עם הכלב? בכל ביקורת תוכלו לראות באילו נעליים ניסו את הרפידות ובאיזו מידה.</p>
      </div>
      <div>
        <div className="wall11" role="region" aria-label="ביקורות לדוגמה, החליקו בין הכרטיסים" tabIndex={0}>
          {reviews.map(review => <article key={review.name}>
            <div className="bubble46">
              <Rating rating={review.rating} />
              <h3>{review.title}</h3>
              <p>{review.text}</p>
            </div>
            <div className="meta11">
              <span aria-hidden="true">{review.name[0]}</span>
              <div><strong>{review.name}</strong><small>{review.context}</small></div>
              <b>{review.topic}</b>
            </div>
          </article>)}
        </div>
        <div className="nav12">
          <button aria-label="לביקורת הקודמת">→</button>
          <output dir="ltr">01 / 03</output>
          <button aria-label="לביקורת הבאה">←</button>
        </div>
        <div className="reviewTrial">
          <strong>איך תדעו אם זה נוח גם לכם?</strong>
          <p>יש לכם 30 יום מהמסירה לנסות בנעליים שלכם. כדי שתוכלו להחזיר את הרפידות, השאירו אותן שלמות, בלי לגזור.</p>
          <a href="#trial32">איך עובדים 30 ימי הניסיון? ←</a>
        </div>
        <a className="trialPass" href="#trial32">
          <span className="passDays"><b dir="ltr">30</b>ימי ניסיון</span>
          <span className="passCopy">
            <strong>עכשיו תורכם לנסות.</strong>
            <span>יש לכם 30 יום מהמסירה. כדי שתוכלו להחזיר, נסו את הרפידות בלי לגזור.</span>
            <span className="passLink">לפרטי הניסיון <span aria-hidden="true">←</span></span>
          </span>
        </a>
      </div>
    </section>
  );
}
