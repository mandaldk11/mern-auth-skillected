import 'dotenv/config'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import express from 'express'
import userRouter from './routes/userRoutes.js';
import dbConnect from './services/dbConnection.js';


const app = express();
const PORT = process.env.PORT || 8001
    // database connection-
dbConnect()
    // middleware-
app.use(express.json())
app.use(cookieParser())
app.use(cors({ credentials: true }))
    // path/routes-
app.get('/', (req, res) => {
    res.send("welcome to home")
})

app.use("/user", userRouter)



app.listen(PORT, () => {
    console.log(`your server is running at port ${PORT}`);

})