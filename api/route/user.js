import express from "express";

const router = express.Router();

router.get("/test",(req, res)=>{

    console.log("its'working!");

    res.send("it's working");
});

export default router;