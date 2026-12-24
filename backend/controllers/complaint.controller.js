import Complaint, { CATEGORIES, STATUSES } from "../models/Complaint.js";
import { HttpError } from "../middleware/error.middleware.js";

const DETAIL_FIELDS = [
  "studentName",
  "rollNumber",
  "email",
  "category",
  "location",
  "description",
];

// Copy only known fields so clients cannot set _id, createdAt, etc.
function pick(body, fields) {
  const source = body ?? {};
  return Object.fromEntries(
    fields.filter((field) => source[field] !== undefined).map((field) => [field, source[field]])
  );
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Express 5 passes errors from async handlers to the error middleware.

// POST /api/complaints
export async function createComplaint(req, res) {
  // status is not accepted here: every new complaint starts as Pending.
  const complaint = await Complaint.create(pick(req.body, DETAIL_FIELDS));
  res.status(201).json({
    success: true,
    message: "Complaint submitted successfully",
    data: complaint,
  });
}

// GET /api/complaints?rollNumber=&category=&status=
export async function getComplaints(req, res) {
  const { rollNumber, category, status } = req.query;
  const filter = {};

  if (rollNumber) {
    filter.rollNumber = { $regex: escapeRegex(String(rollNumber).trim()), $options: "i" };
  }
  if (category) {
    if (!CATEGORIES.includes(category)) throw new HttpError(400, "Invalid category filter");
    filter.category = category;
  }
  if (status) {
    if (!STATUSES.includes(status)) throw new HttpError(400, "Invalid status filter");
    filter.status = status;
  }

  const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: complaints.length, data: complaints });
}

// GET /api/complaints/:id
export async function getComplaintById(req, res) {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) throw new HttpError(404, "Complaint not found");
  res.json({ success: true, data: complaint });
}

// PUT /api/complaints/:id
export async function updateComplaint(req, res) {
  const updates = pick(req.body, [...DETAIL_FIELDS, "status"]);
  if (Object.keys(updates).length === 0) {
    throw new HttpError(400, "Provide at least one field to update");
  }

  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id,
    { $set: updates },
    { returnDocument: "after", runValidators: true }
  );
  if (!complaint) throw new HttpError(404, "Complaint not found");
  res.json({ success: true, message: "Complaint updated successfully", data: complaint });
}

// DELETE /api/complaints/:id
export async function deleteComplaint(req, res) {
  const complaint = await Complaint.findByIdAndDelete(req.params.id);
  if (!complaint) throw new HttpError(404, "Complaint not found");
  res.json({ success: true, message: "Complaint deleted successfully" });
}
