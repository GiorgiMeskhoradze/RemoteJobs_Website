import express from "express";
import cors from "cors"
import {ENV} from "./config/env"
import { clerkMiddleware } from "@clerk/express";
import userRoutes from "./routes/userRoutes"
import jobRoutes from "./routes/jobRoutes"

const app = express()


app.use(cors({ origin: ENV.FRONTEND_URL }))
app.use(clerkMiddleware())  // auth obj will be attached to the req qobject
app.use(express.json())
app.use(express.urlencoded({ extended: true}))

app.get("/", (req,res) => {
    res.json({
        message: "welcome there",
        endpoints: {
            users: "/api/users", 
            products: "/api/products",
            comments: "/api/comments"
        }
    })
})

app.use("/api/users", userRoutes)
app.use("/api/jobs", jobRoutes)


app.listen(ENV.PORT, () => console.log("Server is up and running on PORT:", ENV.PORT))