import BundleOffers from "./BundleOffers";
export default function ProductPurchase() {
  return (
    <section className={"split product"} id={"pair"}>
      <div className={"photo"}>
        <img
          id={"packshot9"}
          src={"/media/40df679e07b4.webp"}
          alt={"זוג רפידות SHIFT 01 ואריזת המותג"}
        />
      </div>
      <div className={"copy"} id={"bundle26"}>
        <span className={"eyebrow"}>{"08 / SHIFT 01"}</span>
        <h2>נעלי עבודה בבוקר.<br /><mark>סניקרס בערב.</mark></h2>
        <p className="bundleStory">זוכרים את ה״אבא, יוצאים לשחק?״ כשיש רפידות גם בסניקרס, נשאר רק לנעול אותן ולענות ״יאללה, בוא״.</p>
        <div id={"fitNote34"} role={"status"} hidden />
        <svg
          width={"0"}
          height={"0"}
          style={{ position: "absolute" }}
          aria-hidden={"true"}
        >
          <defs>
            <clipPath id={"soleClip"}>
              <path
                d={
                  "M18 148C18 111 56 89 111 94C196 104 217 99 280 77C366 48 479 76 481 146C482 209 386 227 302 211C224 195 209 187 113 202C57 208 18 189 18 148Z"
                }
              />
            </clipPath>
            <g id={"unit7"}>
              <image
                width={"500"}
                height={"281"}
                href={"/media/27571538789f.jpeg"}
                clipPath={"url(#soleClip)"}
              />
            </g>
          </defs>
        </svg>
        <BundleOffers />
        <div className={"row"}>
          <b>{"בחירת מידה"}</b>
          <button className={"text"} data-action="event24">
            {"השוואת אורכים"}
          </button>
        </div>
        <div id={"mode11"}>
          <button data-action="event25">{"מידה אחת לכולם"}</button>
          <button data-action="event26">{"מידות שונות"}</button>
        </div>
        <div id={"shared11"} />
        <div id={"separate11"} hidden />
        <div id={"hint"} aria-live={"polite"} />
        <button className={"cta"} id={"add"} disabled>
          {"הוספה לסל · 179 ₪"}
        </button>
      </div>
    </section>
  );
}
