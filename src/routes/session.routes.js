import express from "express";
import { registerSession, removeData } from "../controllers/session.controller.js";

import internalMiddleware from "../middlewares/internal.middleware.js";


const router = express.Router();

// router.post("/register", registerSession);

router.post(
    "/sync",
    internalMiddleware,
    registerSession
);


router.post("/uninstall", internalMiddleware, removeData);



export default router;

// jk