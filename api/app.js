import express from "express";
import authRoute from "./route/auth.js";
const app = express();
console.log("hello");
app.use(express.json());
app.use("/api/auth",authRoute);
const port = 8800
app.listen(port, ()=>{

    console.log("http://localhost:"+ port);
})