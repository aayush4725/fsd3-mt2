import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import { getDashboardStats } from "../services/dashboard.service.js";

const CARDS = [
  { key: "total", label: "Total complaints", to: "/complaints" },
  { key: "pending", label: "Pending", to: "/complaints?status=Pending" },
  { key: "inProgress", label: "In progress", to: "/complaints?status=In+Progress" },
  { key: "resolved", label: "Resolved", to: "/complaints?status=Resolved" },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getDashboardStats()
      .then((data) => active && setStats(data))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Current state of all campus facility complaints.</p>
        </div>
        <Link className="btn btn-primary" to="/submit">
          Submit complaint
        </Link>
      </div>
      {error && <Alert>{error}</Alert>}
      <div className="stats" aria-busy={!stats && !error}>
        {CARDS.map(({ key, label, to }) => (
          <Link key={key} to={to} className={`card stat stat-${key}`}>
            <span className="stat-label">{label}</span>
            <span className="stat-value">{stats ? stats[key] : "–"}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
