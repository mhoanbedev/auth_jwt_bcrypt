import express, { Express } from "express"
import dotenv from "dotenv"
import cors from "cors"
import * as database from "./configs/database"
import mainV1Routes from "./routes/index.routes"

const app: Express = express();
const port: number | string = process.env.PORT || 3000;

dotenv.config();
database.connect();

app.set("trust proxy", 1);

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));




mainV1Routes(app)




app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})