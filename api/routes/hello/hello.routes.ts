import { Router } from "express";
import { getHello } from "./hello.controller";

export const helloRoutes = Router();

helloRoutes.get("/hello", getHello);
