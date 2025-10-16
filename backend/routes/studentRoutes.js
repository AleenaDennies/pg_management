// import express from "express";
// const router = express.Router();

// // Example student routes
// router.get("/", (req, res) => {
//   res.json({ message: "Get all students" });
// });

// router.post("/", (req, res) => {
//   res.json({ message: "Add a new student" });
// });

// export default router;
import express from "express";
import {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", addStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;
