import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import ComplaintList from "../components/ComplaintList.jsx";
import { CATEGORIES, STATUSES } from "../constants.js";
import {
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from "../services/complaint.service.js";

export default function Complaints() {
  // Filters live in the URL so they survive opening a complaint and going back.
  const [params, setParams] = useSearchParams();
  const rollNumber = params.get("rollNumber") ?? "";
  const category = params.get("category") ?? "";
  const status = params.get("status") ?? "";
  const hasFilters = Boolean(rollNumber || category || status);

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notice, setNotice] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    // Short delay so typing a roll number does not send a request per key.
    const timer = setTimeout(async () => {
      try {
        const data = await getComplaints({ rollNumber: rollNumber.trim(), category, status });
        if (!active) return;
        setComplaints(data);
        setLoadError("");
      } catch (error) {
        if (active) setLoadError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [rollNumber, category, status, reloadKey]);

  function setFilter({ target: { name, value } }) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );
  }

  async function runAction(id, action, message) {
    setBusyId(id);
    setNotice(null);
    try {
      await action();
      setNotice({ type: "success", text: message });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setBusyId(null);
      setReloadKey((key) => key + 1);
    }
  }

  function handleStatusChange(complaint, newStatus) {
    runAction(
      complaint._id,
      () => updateComplaint(complaint._id, { status: newStatus }),
      `${complaint.rollNumber}: status changed to ${newStatus}.`
    );
  }

  function handleDelete(complaint) {
    const question = `Delete the ${complaint.category} complaint from ${complaint.studentName} (${complaint.rollNumber})? This cannot be undone.`;
    if (!window.confirm(question)) return;
    runAction(complaint._id, () => deleteComplaint(complaint._id), "Complaint deleted.");
  }

  let content;
  if (loading) {
    content = <p className="muted">Loading complaints…</p>;
  } else if (loadError) {
    content = (
      <Alert>
        {loadError}{" "}
        <button type="button" className="btn" onClick={() => setReloadKey((key) => key + 1)}>
          Try again
        </button>
      </Alert>
    );
  } else if (complaints.length === 0) {
    content = (
      <p className="card empty">
        {hasFilters ? "No complaints match these filters." : "No complaints have been submitted yet."}
      </p>
    );
  } else {
    content = (
      <>
        <p className="muted">
          {complaints.length} {complaints.length === 1 ? "complaint" : "complaints"}
        </p>
        <ComplaintList
          complaints={complaints}
          busyId={busyId}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </>
    );
  }

  return (
    <>
      <h1>All complaints</h1>
      <div className="filters">
        <div className="field">
          <label htmlFor="rollNumber">Search by roll number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="search"
            value={rollNumber}
            onChange={setFilter}
          />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={category} onChange={setFilter}>
            <option value="">All categories</option>
            {CATEGORIES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={status} onChange={setFilter}>
            <option value="">All statuses</option>
            {STATUSES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => setParams({}, { replace: true })}
          disabled={!hasFilters}
        >
          Clear filters
        </button>
      </div>
      {notice && <Alert type={notice.type}>{notice.text}</Alert>}
      {content}
    </>
  );
}
