import Express from "express";
import cors from "cors";
import userRoutes from "@/routes/user/user.route";
import youtubeRoutes from "@/routes/youtube/youtube.route";
import metaRoutes from "@/routes/meta/meta.route";
import { errorHandler } from "@/middlewares/error.middleware";
import { envConfig } from "@/config/env.config";

const app = Express();

// CORS configuration to allow Next.js frontend requests
app.use(
  cors({
    origin: [envConfig.CORS_ORIGIN, "http://localhost:3000"],
    credentials: true,
  }),
);

// MIDDLEWARES
app.use(Express.json());
app.use(Express.urlencoded({ extended: true }));

// HEALTHCHECK
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// ROUTES
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", youtubeRoutes);
app.use("/api/v1/auth", metaRoutes);

// GLOBAL ERROR HANDLER
app.use(errorHandler);

const PORT = envConfig.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
