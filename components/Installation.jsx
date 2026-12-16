export default function Installation() {
  return (
    <section className={"film editor"} id={"film"}>
      <div>
        <span className={"tag"}>{"02 / QUICK FIT"}</span>
        <h2>
          {"אותה נעל."}
          <br />
          <em>{"רפידה חדשה."}</em>
        </h2>
        <p>
          {
            "אם הרפידה נשלפת, הוציאו אותה. החליקו את הרפידה החדשה פנימה מהקצה הרחב, הצמידו את העקב וודאו שאין קפלים."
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
