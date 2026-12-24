import { Router } from "express";
import {
  createComplaint,
  deleteComplaint,
  getComplaintById,
  getComplaints,
  updateComplaint,
} from "../controllers/complaint.controller.js";
import { validateObjectId } from "../middleware/error.middleware.js";

const router = Router();

router.route("/").post(createComplaint).get(getComplaints);
router
  .route("/:id")
  .all(validateObjectId)
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

export default router;
