import express from "express";
import {
  createReport,
  getUserReports,
  deleteReport,
} from "../controller/report.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.post("/create", isAuthenticated, createReport);
router.get("/my-reports", isAuthenticated, getUserReports);
router.delete("/delete/:id", isAuthenticated, deleteReport);

export default router;