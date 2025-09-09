import  express,{ Express } from "express";
import "dotenv/config"
import connectDB  from "./config/db";
import { } from "./routes/BookRoute";
import {} from "./routes/UserRoute"


const port = process.env.PORT
const app: Express =express()


app.use(express.json())

connectDB()

app.listen(port,()=>{
    console.log(`our port is here http://localhost: ${port}`, new Date().toDateString())
})