import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
import StatusSelect from "./StatusSelect.jsx";

export default function ComplaintList({ complaints, busyId, onStatusChange, onDelete }) {
  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Roll number</th>
            <th>Student</th>
            <th>Category</th>
            <th>Location</th>
            <th>Submitted</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td className="nowrap">{complaint.rollNumber}</td>
              <td>{complaint.studentName}</td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td className="nowrap">{new Date(complaint.createdAt).toLocaleDateString()}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              <td>
                <div className="actions">
                  <StatusSelect
                    value={complaint.status}
                    onChange={(status) => onStatusChange(complaint, status)}
                    disabled={busyId === complaint._id}
                    aria-label={`Update status for ${complaint.rollNumber}`}
                  />
                  <Link className="btn" to={`/complaints/${complaint._id}`}>
                    View
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onDelete(complaint)}
                    disabled={busyId === complaint._id}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
