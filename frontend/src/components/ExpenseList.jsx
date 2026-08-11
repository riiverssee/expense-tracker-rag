import { useEffect, useState } from "react";
import { UtensilsCrossed, Car, Film, Zap, ShoppingBag, HeartPulse, MoreHorizontal } from "lucide-react";
import { fetchExpenses } from "../api";
import StatCards from "./StatCards";
import AddExpenseForm from "./AddExpenseForm";

const CATEGORY_META = {
  Food: { cls: "badge-food", Icon: UtensilsCrossed },
  Transport: { cls: "badge-transport", Icon: Car },
  Entertainment: { cls: "badge-entertainment", Icon: Film },
  Utilities: { cls: "badge-utilities", Icon: Zap },
  Shopping: { cls: "badge-shopping", Icon: ShoppingBag },
  Health: { cls: "badge-health", Icon: HeartPulse },
  Other: { cls: "badge-other", Icon: MoreHorizontal },
};

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses()
      .then(setExpenses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  function handleAdded(newExpense) {
    setExpenses((prev) => [newExpense, ...prev]);
  }

  if (loading) return <p className="muted">Loading your expenses…</p>;
  if (error) return <p className="error">Couldn't load expenses: {error}</p>;

  return (
    <div>
      <StatCards expenses={expenses} />

      <AddExpenseForm onAdded={handleAdded} />

      <div className="section-card">
        <h3>Recent transactions</h3>
        {expenses.length === 0 ? (
          <p className="muted">No entries yet — add your first expense above.</p>
        ) : (
          <div className="txn-list">
            {expenses.map((e) => {
              const meta = CATEGORY_META[e.category] || CATEGORY_META.Other;
              const { Icon } = meta;
              return (
                <div className="txn-row" key={e.id}>
                  <div className={`txn-badge ${meta.cls}`}><Icon size={16} /></div>
                  <div className="txn-info">
                    <div className="txn-merchant">{e.merchant || e.category}</div>
                    <div className="txn-sub muted">{e.category} · {e.date}</div>
                  </div>
                  <div className="txn-amount mono">-₹{parseFloat(e.amount).toLocaleString("en-IN")}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}