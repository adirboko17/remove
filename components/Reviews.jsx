// AliExpress item 1005010759633149, 1 Pair. The listing pools sellers.
const reviews = [
  {
    badge: "מ", range: "41–43", date: "05.03.2026", rating: 5,
    topic: "הליכה", title: "ההבדל מורגש בהליכה",
    text: "העקב והקשת מקבלים תמיכה טובה. הרבה יותר נוח לי ללכת עם הרפידות האלה. אהבתי שאפשר לגזור אותן לפי הנעל ושהן נשארות במקום.",
    excerpt: "הרבה יותר נוח לי ללכת איתן. הן תומכות בעקב ובקשת ונשארות במקום."
  },
  {
    badge: "א", range: "38–40", date: "18.08.2026", rating: 5,
    topic: "התאמה לנעל", title: "הזמנתי שלושה זוגות",
    text: "כבר ממבט ראשון הן נראות איכותיות. יש חיזוק באזור הקשת ואפשר לגזור אותן לפי המידה של הנעל. הזמנתי שלושה זוגות.",
    excerpt: "הזמנתי שלושה זוגות. יש חיזוק באזור הקשת ואפשר לגזור לפי הנעל."
  },
  {
    badge: "ש", range: "41–43", date: "06.05.2026", rating: 5,
    topic: "ריכוך ותמיכה", title: "רכות מקדימה ויציבות בעקב",
    text: "מקדימה הריפוד רך ונעים בהליכה. באזור הקשת והעקב הרפידה יציבה יותר. הבד בחלק העליון נעים ולא הרגשתי שפשופים.",
    excerpt: "מקדימה הריפוד רך ונעים בהליכה. באזור הקשת והעקב הרפידה יציבה יותר."
  },
  {
    badge: "נ", range: "44–46", date: "16.08.2026", rating: 5,
    topic: "קנייה חוזרת", title: "כבר הזמנתי אותן בעבר",
    text: "זאת לא הפעם הראשונה שאני מזמין. יש בסיס קשיח מתחת לעקב וריפוד רך מעליו. בדיוק מה שחיפשתי.",
    excerpt: "כבר הזמנתי אותן בעבר. בסיס קשיח מתחת לעקב וריפוד רך מעליו."
  }
];

const reviewPrefix = process.env.LOCAL_REVIEW_PREVIEW === "1" ? "" : "דגם דומה · ";

function Rating({ rating, range }) {
  return <div className="reviewRating">
    {rating && <span className="stars11" dir="ltr" aria-label={rating + " מתוך 5"}>{"★".repeat(rating) + "☆".repeat(5-rating)}</span>}
    {range && <small>{reviewPrefix}<bdi dir="ltr">{range}</bdi></small>}
  </div>;
}

export function ReviewStrip({ id }) {
  return <div id={id} role="region" aria-label="ביקורות מתורגמות">
    <div className="strip37" tabIndex={0}>
      {reviews.map(review => <div className="quote37" key={review.date}>
        <Rating rating={review.rating} range={review.range} />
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
        <p>מה מרגישים בהליכה ואיך הרפידה יושבת אחרי הגזירה?</p>
      </div>
      <div>
        <div className="wall11" role="region" aria-label="ביקורות מתורגמות, החליקו בין הכרטיסים" tabIndex={0}>
          {reviews.map(review => <article key={review.date}>
            <div className="bubble46">
              <Rating rating={review.rating} />
              <h3>{review.title}</h3>
              <p>{review.text}</p>
            </div>
            <div className="meta11">
              <span aria-hidden="true">{review.badge}</span>
              <div><strong>מידות <bdi dir="ltr">{review.range}</bdi></strong><small>{reviewPrefix}<bdi dir="ltr">{review.date}</bdi></small></div>
              <b>{review.topic}</b>
            </div>
          </article>)}
        </div>
        <div className="nav12">
          <button aria-label="לביקורת הקודמת">→</button>
          <output dir="ltr">01 / {String(reviews.length).padStart(2, "0")}</output>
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
