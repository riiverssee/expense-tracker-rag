import { useState } from "react";
import { askExpenses } from "../api";

export default function AskExpenses() {
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const suggestions = [
    "How much did I spend on food?",
    "What did I spend the most on?",
    "List my transport expenses.",
  ];

  async function handleAsk(q) {
    const finalQuestion = q || question;
    if (!finalQuestion.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await askExpenses(finalQuestion);
      setHistory((h) => [...h, result]);
      setQuestion("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ask-card">
      <div className="ask-history">
        {history.length === 0 && (
          <div className="ask-empty">
            <p className="muted">Ask a question about your spending. Try:</p>
            <div className="suggestion-row">
              {suggestions.map((s) => (
                <button key={s} className="chip-btn" onClick={() => handleAsk(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {history.map((entry, i) => (
          <div className="qa-entry" key={i}>
            <p className="qa-question">{entry.question}</p>
            <p className="qa-answer">{entry.answer}</p>
          </div>
        ))}
        {loading && <p className="muted">Thinking…</p>}
        {error && <p className="error">{error}</p>}
      </div>

      <form
        className="ask-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk();
        }}
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about your expenses…"
        />
        <button type="submit" disabled={loading}>Ask</button>
      </form>
    </div>
  );
}
