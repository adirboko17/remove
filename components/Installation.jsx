export default function Installation() {
  return (
    <section className={"film editor"} id={"film"}>
      <div>
        <span className={"tag"}>{"06 / QUICK FIT"}</span>
        <h2>
          {"אותה נעל."}
          <br />
          <em>{"רפידה חדשה."}</em>
        </h2>
        <p>
          {
            "שלפו בעדינות מהעקב. הכניסו את הרפידה החדשה מהקצה הרחב ובדקו שהיא יושבת בלי קפלים."
          }
        </p>
      </div>
      <div className={"fit13"}>
        <video
          muted
          autoPlay
          loop
          playsInline
          id={"fit13"}
          preload={"metadata"}
          aria-label={"הוצאת הרפידה המקורית והכנסת רפידת RE:MOVE"}
          poster={"/media/10d9eb172860.jpeg"}
          src={"/media/9b45ad341618.mp4"}
        />
      </div>
    </section>
  );
}
