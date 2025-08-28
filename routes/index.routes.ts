import { Express } from "express"
import * as middleWareAuth from "../middleware/auth.middleware"
import { authRoutes } from "./auth.routes"
import { userRoutes } from "./user.routes"
const mainV1Routes = (app: Express): void => {
    app.use("/user", authRoutes)
    app.use("/user", userRoutes)
}

export default mainV1Routes