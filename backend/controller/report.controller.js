import { Report } from "../model/report.model.js";

/* ================= CREATE REPORT ================= */
export const createReport = async (req, res) => {
  try {
    const { creatinine, bp, sugar, stage, risk } = req.body;
    const userId = req.userId;
    console.log(req.body  );

    if (!userId) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    const report = await Report.create({
      user: userId,
      creatinine,
      bp,
      sugar,
      stage,
      risk,
    });

    res.status(201).json({ success: true, message: "Report saved", report });
    console.log("Report saved:", report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to save report" });
    console.log("Error saving report:", error);
  }
};

/* ================= GET REPORTS ================= */
export const getUserReports = async (req, res) => {
  try {
    const reports = await Report.find({ user: req.userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reports,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch reports" });
  }
};

/* ================= DELETE REPORT ================= */
export const deleteReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ success: false, message: "Report not found" });
    }

    if (report.user.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await Report.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: "Report deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Delete failed" });
  }
};