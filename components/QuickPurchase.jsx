import BundleOffers from "./BundleOffers";
export default function QuickPurchase() {
  return (
    <section
      className={"product"}
      id={"pairTop"}
      aria-label={"בחירת חבילה ומידה"}
    >
      <div className={"copy"} id={"quick55"}>
        <h2>{"איזו חבילה מתאימה לך?"}</h2>
        <div id={"fitNote34Top"} role={"status"} hidden />
        <BundleOffers quick />
        <div className={"row"}>
          <b>{"בחירת מידה"}</b>
          <button className={"text"} data-action="event8">
            {"השוואת אורכים"}
          </button>
        </div>
        <div id={"mode11Top"}>
          <button data-action="event9">{"מידה אחת לכולם"}</button>
          <button data-action="event10">{"מידות שונות"}</button>
        </div>
        <div id={"shared11Top"} />
        <div id={"separate11Top"} hidden />
        <div id={"hintTop"} aria-live={"polite"} />
        <button className={"cta"} id={"addTop"} disabled>
          {"הוספה לסל · 179 ₪"}
        </button>
        <a className={"try55"} href={"#trial32"}>
          <svg
            width={"21"}
            height={"21"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            aria-hidden={"true"}
          >
            <path d={"M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM8 12l3 3 5-6"} />
          </svg>
          {"30 ימי ניסיון מהמסירה"}
        </a>
      </div>
    </section>
  );
}
