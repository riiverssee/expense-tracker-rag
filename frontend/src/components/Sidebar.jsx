import { BookText, MessageCircleQuestion, PieChart, LogOut } from "lucide-react";

const NAV_ITEMS = [
  { id: "ledger", label: "Ledger", Icon: BookText },
  { id: "ask", label: "Ask", Icon: MessageCircleQuestion },
  { id: "insights", label: "Insights", Icon: PieChart },
];

export default function Sidebar({ active, onChange, username, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">E</span>
        <span className="brand-name">Expense Ledger</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`sidebar-link ${active === id ? "sidebar-link-active" : ""}`}
            onClick={() => onChange(id)}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-user">
        <span className="mono muted">{username}</span>
        <button className="sidebar-logout" onClick={onLogout}>
          <LogOut size={15} /> Log out
        </button>
      </div>
    </aside>
  );
}