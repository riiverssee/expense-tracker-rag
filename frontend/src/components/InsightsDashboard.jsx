import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, CartesianGrid, PieChart, Pie, Legend,
} from "recharts";
import { Store } from "lucide-react";
import { fetchInsights } from "../api";

const CATEGORY_COLORS = {
  Food: "#FB923C",
  Transport: "#3B82F6",
  Entertainment: "#EC4899",
  Utilities: "#EAB308",
  Shopping: "#A855F7",
  Health: "#10B981",
  Other: "#64748B",
};

const tooltipStyle = { background: "#FFFFFF", border: "1px solid #ECE9F7", borderRadius: 8, fontFamily: "Inter, sans-serif", fontSize: 12 };

export default function InsightsDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInsights().then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="error">Couldn't load insights: {error}</p>;
  if (!data) return <p className="muted">Loading insights…</p>;

  const total = data.by_category.reduce((sum, c) => sum + parseFloat(c.total), 0);

  return (
    <div className="insights-grid">
      <div className="section-card">
        <h3>Spend by category</h3>
        {data.by_category.length === 0 ? (
          <p className="muted">No data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.by_category}>
              <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#6B6785" }} axisLine={{ stroke: "#ECE9F7" }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#6B6785" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                {data.by_category.map((entry, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[entry.category] || "#64748B"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="insights-row">
        <div className="section-card">
          <h3>Expense breakdown</h3>
          {data.by_category.length === 0 ? (
            <p className="muted">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={data.by_category}
                  dataKey="total"
                  nameKey="category"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {data.by_category.map((entry, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[entry.category] || "#64748B"} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => `₹${v.toLocaleString("en-IN")} (${((v / total) * 100).toFixed(0)}%)`} />
                <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter, sans-serif" }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="section-card">
          <h3>Monthly trend</h3>
          {data.by_month.length === 0 ? (
            <p className="muted">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={230}>
              <LineChart data={data.by_month}>
                <CartesianGrid stroke="#ECE9F7" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B6785" }} axisLine={{ stroke: "#ECE9F7" }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6B6785" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="total" stroke="#7C3AED" strokeWidth={3} dot={{ fill: "#FB7185", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="section-card">
        <h3>Top merchants</h3>
        {data.top_merchants.length === 0 ? (
          <p className="muted">No data yet.</p>
        ) : (
          <div className="merchant-list">
            {data.top_merchants.map((m, i) => (
              <div className="merchant-row" key={i}>
                <span className="merchant-rank"><Store size={15} /></span>
                <span className="merchant-name">{m.merchant || "Unknown"}</span>
                <span className="mono col-amount">₹{parseFloat(m.total).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}