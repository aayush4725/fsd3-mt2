import Complaint from "../models/Complaint.js";

// GET /api/dashboard
export async function getDashboardStats(req, res) {
  const groups = await Complaint.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  const counts = Object.fromEntries(groups.map(({ _id, count }) => [_id, count]));

  res.json({
    success: true,
    data: {
      total: groups.reduce((sum, { count }) => sum + count, 0),
      pending: counts["Pending"] ?? 0,
      inProgress: counts["In Progress"] ?? 0,
      resolved: counts["Resolved"] ?? 0,
    },
  });
}
