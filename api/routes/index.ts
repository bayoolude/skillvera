import { Router } from "express";
import { authRoutes } from "./auth";
import { helloRoutes } from "./hello";

export { registerBetterAuthRoutes } from "./auth";
export { healthRoutes } from "./health";

export const apiRoutes = Router();

apiRoutes.use(authRoutes);
apiRoutes.use(helloRoutes);
