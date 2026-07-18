import express from "express";

import internalMiddleware from "../middlewares/internal.middleware.js";

import {
    getPublicAnnouncement
} from "../controllers/public.controller.js";

const router = express.Router();

router.get(
    "/announcement",
    internalMiddleware,
    getPublicAnnouncement
);

export default router;