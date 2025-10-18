import { Router } from "express";
import {
  healthCheckControllerA,
  healthCheckControllerB,
  healthCheckController,
} from "../controllers/healthcheck.controller.js";

const healthCheckRouter = Router();

healthCheckRouter.route("/a").get(healthCheckControllerA);
healthCheckRouter.route("/b").get(healthCheckControllerB);
healthCheckRouter.route("/").get(healthCheckController);

export { healthCheckRouter };
