import type { RequestHandler } from "express";

export const getHello: RequestHandler = (_req, res) => {
  res.json({ hello: "world" });
};
