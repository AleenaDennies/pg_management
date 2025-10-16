import express from "express";
import { submitComplaint, getComplaints, updateStatus } from "../controllers/complaintController.js";

const router = express.Router();

router.post("/", submitComplaint);       // Submit new complaint
router.get("/", getComplaints);          // Get all complaints
router.patch("/:id", updateStatus);      // Update complaint status

export default router;
