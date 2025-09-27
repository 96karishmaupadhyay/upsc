import express from "express"
import { LoginUser, SignUpUser } from "../controllers/users.controller.js";
const router=express.Router()
router.post("/signup",SignUpUser)
router.get("/login",LoginUser)

export default router;