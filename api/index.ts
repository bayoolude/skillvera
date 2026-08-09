import express from "express";
import helmet from "helmet";
import cors from "cors";
import { pathToFileURL } from "node:url";
import { getTrustedOrigins } from "./config/origins.js";
import { connectDB } from "./database/connection.js";
import {
  apiRoutes,
  healthRoutes,
  registerBetterAuthRoutes,
} from "./routes/index.js";

const app = express();
const port = Number(process.env.PORT ?? 3005);
const trustedOrigins = getTrustedOrigins();
const trustedOriginSet = new Set(trustedOrigins);

app.use(
  helmet(
    process.env.NODE_ENV === "production"
      ? undefined
      : {
          contentSecurityPolicy: {
            directives: {
              upgradeInsecureRequests: null,
            },
          },
        },
  ),
);
app.use(
  cors({
    origin(origin, callback) {
      callback(null, !origin || trustedOriginSet.has(origin));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Better Auth must receive the untouched request body.
registerBetterAuthRoutes(app);

app.use(express.json());
app.use(healthRoutes);
app.use("/api", apiRoutes);

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  },
);

connectDB().catch(console.error);

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  app.listen(port, () => {
    console.log(`API server listening on port ${port}`);
  });
}

export const handler = app;
export default app;
