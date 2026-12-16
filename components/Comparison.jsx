export default function Comparison() {
  return (
    <section className={"rm6 compare6"} id={"compare"}>
      <div>
        <span className="tag">01 / SIDE BY SIDE</span>
        <h2>
          כבר יש לי רפידה.
          <br />
          <em>מה שונה בזו?</em>
        </h2>
        <p>
          למעלה רפידה שטוחה. למטה <bdi>SHIFT 01</bdi> עם קימור בין שתי כריות הריכוך.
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
