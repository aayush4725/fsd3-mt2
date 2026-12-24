import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import StatusSelect from "../components/StatusSelect.jsx";
import { getComplaintById, updateComplaint } from "../services/complaint.service.js";

const formatDate = (value) => new Date(value).toLocaleString();

export default function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setComplaint(null);
    setLoadError("");
    setNotice(null);
    getComplaintById(id)
      .then((data) => active && setComplaint(data))
      .catch((error) => active && setLoadError(error.message));
    return () => {
      active = false;
    };
  }, [id]);

  async function handleStatusChange(status) {
    setSaving(true);
    setNotice(null);
    try {
      setComplaint(await updateComplaint(id, { status }));
      setNotice({ type: "success", text: `Status changed to ${status}.` });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="narrow">
      <Link to="/complaints">← Back to all complaints</Link>
      <h1>Complaint details</h1>
      {loadError && <Alert>{loadError}</Alert>}
      {notice && <Alert type={notice.type}>{notice.text}</Alert>}
      {!complaint && !loadError && <p className="muted">Loading complaint…</p>}
      {complaint && (
        <article className="card details">
          <div className="details-head">
            <div>
              <h2>{complaint.category}</h2>
              <p className="muted">{complaint.location}</p>
            </div>
            <StatusBadge status={complaint.status} />
          </div>
          <p className="description">{complaint.description}</p>
          <dl>
            <div>
              <dt>Student name</dt>
              <dd>{complaint.studentName}</dd>
            </div>
            <div>
              <dt>Roll number</dt>
              <dd>{complaint.rollNumber}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${complaint.email}`}>{complaint.email}</a>
              </dd>
            </div>
            <div>
              <dt>Complaint ID</dt>
              <dd>{complaint._id}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDate(complaint.createdAt)}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{formatDate(complaint.updatedAt)}</dd>
            </div>
          </dl>
          <div className="field">
            <label htmlFor="status">Update status</label>
            <StatusSelect
              id="status"
              value={complaint.status}
              onChange={handleStatusChange}
              disabled={saving}
            />
          </div>
        </article>
      )}
    </div>
  );
}
