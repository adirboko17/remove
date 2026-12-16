export default function Comparison() {
  return (
    <section className={"rm6 compare6"} id={"compare"}>
      <div>
        <span className={"tag"}>{"STEP BY STEP / 01"}</span>
        <h2>
          {"אותה נעל."}
          <br />
          <em>{"מה השתנה בפנים?"}</em>
        </h2>
        <p>
          {"למעלה רפידה שטוחה. למטה "}
          <bdi>{"SHIFT 01"}</bdi>
          {" עם קימור מתחת לקשת וריפוד בעקב ובקדמת כף הרגל."}
        </p>
      </div>
      <div className={"pair21"}>
        <video
          id={"step21"}
          muted
          playsInline
          loop
          preload={"metadata"}
          aria-label={
            "שתי נעליים בחתך צד בזמן דריכה. למעלה רפידה שטוחה ולמטה SHIFT 01"
          }
          poster={"/media/1e3f588801eb.jpeg"}
          src={"/media/d2abd521d036.mp4"}
        />
        <span>{"רפידה שטוחה"}</span>
        <span dir={"ltr"}>{"SHIFT 01"}</span>
      </div>
    </section>
  );
}
