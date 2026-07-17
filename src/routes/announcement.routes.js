import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
  saveAnnouncement,
  getAnnouncement,
  deleteAnnouncement
} from "../controllers/announcement.controller.js";

const router = express.Router();

router.post("/save", authMiddleware, saveAnnouncement);

router.get("/me", authMiddleware, getAnnouncement);

router.delete("/me", authMiddleware, deleteAnnouncement);

export default router;  