export default function FootAnatomy() {
  return (
    <section className={"rm6 scan12"} id={"xray"}>
      <div>
        <span className="tag" dir="ltr">02 / הדמיית הקשת</span>
        <h2>
          למה דווקא
          <br />
          <em>באמצע?</em>
        </h2>
        <p>
          חשבו על הדקות במשמרת שבהן אתם פשוט עומדים במקום. שימו לב לרווח שמתחת לקשת כף הרגל בהדמיה. לשם מגיע הקימור הירוק, כדי לתת לקשת תמיכה גם בעמידה.
        </p>
      </div>
      <div>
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
      </div>
    </section>
  );
}
