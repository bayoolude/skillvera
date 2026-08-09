import { Router } from "express";
import { getHello } from "./hello.controller.js";

export const helloRoutes = Router();

helloRoutes.get("/hello", getHello);
