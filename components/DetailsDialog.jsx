export default function DetailsDialog() {
  return (
    <dialog id={"modal"} aria-label={"מידות וסל"}>
      <div className={"row"}>
        <h3 id={"title"} />
        <button className={"close"} aria-label={"סגירה"} data-action="event30">
          {"×"}
        </button>
      </div>
      <section id={"inside"} />
    </dialog>
  );
}
