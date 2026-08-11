import { useState } from "react";
import { Plus } from "lucide-react";
import { createExpense } from "../api";

const CATEGORIES = ["Food", "Transport", "Entertainment", "Utilities", "Shopping", "Health", "Other"];

function today() {
  return new Date().toISOString().split("T")[0];
}

export default function AddExpenseForm({ onAdded }) {
  const [form, setForm] = useState({ date: today(), category: "", amount: "", merchant: "", note: "" });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!form.category || !form.amount) {
      setError("Category and amount are required.");
      return;
    }
    setSaving(true);
    try {
      const created = await createExpense(form);
      onAdded(created);
      setForm({ date: today(), category: "", amount: "", merchant: "", note: "" });
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="section-card">
      <h3>Add expense</h3>
      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="expense-form-grid">
          <label>
            Category
            <select value={form.category} onChange={(e) => update("category", e.target.value)}>
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Amount
            <input type="number" step="0.01" min="0" placeholder="0.00" value={form.amount} onChange={(e) => update("amount", e.target.value)} />
          </label>
          <label>
            Date
            <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} />
          </label>
          <label>
            Merchant / Payee
            <input type="text" placeholder="e.g. Swiggy" value={form.merchant} onChange={(e) => update("merchant", e.target.value)} />
          </label>
          <label className="expense-form-note">
            Notes
            <input type="text" placeholder="Optional" value={form.note} onChange={(e) => update("note", e.target.value)} />
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={saving}>
          <Plus size={15} /> {saving ? "Adding…" : "Add expense"}
        </button>
      </form>
    </div>
  );
}