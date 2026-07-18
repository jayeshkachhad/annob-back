import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";

import sessionRoutes from "./routes/session.routes.js";
import announcementRoutes from "./routes/announcement.routes.js";
import publicRoutes from "./routes/public.routes.js";


const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// session routes
app.use("/api/session", sessionRoutes);

// announcement bar route
app.use("/api/announcement", announcementRoutes);


// public routes
app.use("/api/public", publicRoutes);

app.get("/test", (req, res) => {
    res.json({
        success: true,
        message : "Working ... 17072026"
    })
})

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend Running"
    });
});




export default app;

// jk