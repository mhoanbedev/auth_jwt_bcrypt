import { Router } from "express";
import * as controller from "../controllers/user.controller"
import * as authMiddleware from "../middleware/auth.middleware";
import { loadUser } from "../middleware/loadUser.middleware";
const router: Router = Router();




router.get("/profile",authMiddleware.authMiddleware,loadUser, controller.profile)

export const userRoutes: Router = router;