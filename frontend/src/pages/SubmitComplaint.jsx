import { useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import ComplaintForm from "../components/ComplaintForm.jsx";
import { createComplaint } from "../services/complaint.service.js";

export default function SubmitComplaint() {
  const [created, setCreated] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(form) {
    setCreated(null);
    setError("");
    try {
      setCreated(await createComplaint(form));
    } catch (err) {
      setError(err.message);
      throw err; // lets the form show field errors and keep its values
    } finally {
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <div className="narrow">
      <h1>Submit a complaint</h1>
      <p className="muted">All fields are required.</p>
      {created && (
        <Alert type="success">
          Complaint submitted successfully.{" "}
          <Link to={`/complaints/${created._id}`}>View complaint</Link>
        </Alert>
      )}
      {error && <Alert>{error}</Alert>}
      <ComplaintForm onSubmit={handleSubmit} />
    </div>
  );
}
