import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ExpenseList from "./components/ExpenseList";
import AskExpenses from "./components/AskExpenses";
import InsightsDashboard from "./components/InsightsDashboard";
import Login from "./components/Login";
import "./App.css";

const TITLES = {
  ledger: "Ledger",
  ask: "Ask your expenses",
  insights: "Insights",
};

export default function App() {
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [active, setActive] = useState("ledger");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUsername(null);
  }

  if (!username) {
    return <Login onAuth={setUsername} />;
  }

  return (
    <div className="app-shell">
      <Sidebar active={active} onChange={setActive} username={username} onLogout={handleLogout} />

      <main className="app-main">
        <header className="main-header">
          <h1>{TITLES[active]}</h1>
        </header>

        {active === "ledger" && <ExpenseList />}
        {active === "ask" && <AskExpenses />}
        {active === "insights" && <InsightsDashboard />}
      </main>
    </div>
  );
}