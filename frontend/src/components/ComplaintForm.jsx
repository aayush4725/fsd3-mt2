import { useState } from "react";
import { CATEGORIES } from "../constants.js";

const EMPTY_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "",
  location: "",
  description: "",
};

const LABELS = {
  studentName: "Student name",
  rollNumber: "Roll number",
  email: "Email",
  category: "Category",
  location: "Location",
  description: "Description",
};

function validate(form) {
  const errors = {};
  for (const [field, label] of Object.entries(LABELS)) {
    if (!form[field].trim()) errors[field] = `${label} is required`;
  }
  if (!errors.studentName && form.studentName.trim().length < 2) {
    errors.studentName = "Student name must be at least 2 characters";
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!errors.description && form.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters";
  }
  return errors;
}

function Field({ name, error, className = "", children }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={name}>{LABELS[name]}</label>
      {children}
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// onSubmit must return a promise; a rejection may carry fieldErrors from the API.
export default function ComplaintForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange({ target: { name, value } }) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm(EMPTY_FORM);
    } catch (error) {
      setErrors(error.fieldErrors ?? {});
    } finally {
      setSubmitting(false);
    }
  }

  const inputProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form className="card form-grid" onSubmit={handleSubmit} noValidate>
      <Field name="studentName" error={errors.studentName}>
        <input {...inputProps("studentName")} maxLength={100} autoComplete="name" />
      </Field>
      <Field name="rollNumber" error={errors.rollNumber}>
        <input {...inputProps("rollNumber")} maxLength={30} autoComplete="off" />
      </Field>
      <Field name="email" error={errors.email}>
        <input {...inputProps("email")} type="email" maxLength={254} autoComplete="email" />
      </Field>
      <Field name="category" error={errors.category}>
        <select {...inputProps("category")}>
          <option value="">Select a category</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </Field>
      <Field name="location" error={errors.location} className="full">
        <input
          {...inputProps("location")}
          maxLength={150}
          placeholder="Building, floor or room number"
        />
      </Field>
      <Field name="description" error={errors.description} className="full">
        <textarea
          {...inputProps("description")}
          rows={5}
          maxLength={1000}
          placeholder="What is wrong, and since when?"
        />
      </Field>
      <div className="full form-footer">
        <p className="muted">
          New complaints start as <strong>Pending</strong>.
        </p>
        <button className="btn btn-primary" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit complaint"}
        </button>
      </div>
    </form>
  );
}
