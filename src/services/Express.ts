import { Request, Response, Application } from "express";
import crawlerRoutes from "../routes/crawlerRoutes.js";

export default async (app: Application) => {
  try {
    app.use("/api", crawlerRoutes);
  } catch (error) {
    console.log("Express Error:", error);
  }
};
