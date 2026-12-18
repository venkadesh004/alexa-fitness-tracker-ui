
export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">ATHENA FITNESS / OVERVIEW</div>
        <h1>Dashboard</h1>
      </div>

      <div className="date-label">{today}</div>
    </header>
  );
}
