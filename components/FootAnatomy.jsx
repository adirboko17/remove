export default function FootAnatomy() {
  return (
    <section className={"rm6 scan12"} id={"xray"}>
      <div>
        <span className="tag" dir="ltr">02 / הדמיית הקשת</span>
        <h2>
          יש מקום אחד בנעל
          <br />
          <em>שקל מאוד לפספס.</em>
        </h2>
        <p>
          את הלחץ בעקב אתם מכירים. גם את התחושה בקדמת כף הרגל אחרי יום ארוך.
        </p>
        <strong>אבל מה קורה ביניהם?</strong>
      </div>
      <figure>
        <video
          id={"scan12"}
          autoPlay
          loop
          muted
          playsInline
          preload={"metadata"}
          aria-label={"איור כף רגל בסגנון רנטגן עם רפידה ובלעדיה"}
          poster={"/media/794c99d5163f.jpeg"}
          src={"/media/23fc06b09e69.mp4"}
        />
      </figure>
      <div className="archAnswer">
        <strong>רואים את הרווח מתחת לקשת?</strong>
        <p>
          בדיוק לשם מגיע הקימור של <bdi>SHIFT 01</bdi>, כדי לתת לכף הרגל תמיכה גם כשאתם עומדים במקום.
        </p>
        <b>כי גם כשאתם עומדים, הרגליים שלכם עובדות.</b>
      </div>
    </section>
  );
}
