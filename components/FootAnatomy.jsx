export default function FootAnatomy() {
  return (
    <section className={"rm6 scan12"} id={"xray"}>
      <div>
        <span className={"tag"}>{"03 / X-RAY"}</span>
        <h2>
          {"מה קורה"}
          <br />
          <em>{"מתחת לכף הרגל?"}</em>
        </h2>
        <p>
          {
            "הקו הירוק מדגיש את קימור הרפידה מתחת לקשת ואת אזורי הריפוד בעקב ובקדמת כף הרגל."
          }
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
