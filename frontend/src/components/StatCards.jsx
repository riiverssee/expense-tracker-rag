import { Wallet, Calendar, Tag, Hash } from "lucide-react";

export default function StatCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const now = new Date();
  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const thisMonthTotal = thisMonth.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const byCategory = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + parseFloat(e.amount);
  });
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  const cards = [
    { label: "Total spent", value: `₹${total.toLocaleString("en-IN")}`, Icon: Wallet, cls: "stat-primary" },
    { label: "This month", value: `₹${thisMonthTotal.toLocaleString("en-IN")}`, Icon: Calendar, cls: "stat-coral" },
    { label: "Top category", value: topCategory ? topCategory[0] : "—", Icon: Tag, cls: "stat-blue" },
    { label: "Entries", value: expenses.length, Icon: Hash, cls: "stat-green" },
  ];

  return (
    <div className="stat-grid">
      {cards.map(({ label, value, Icon, cls }) => (
        <div className={`stat-card ${cls}`} key={label}>
          <div className="stat-icon"><Icon size={16} /></div>
          <div>
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}