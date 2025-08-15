import express from "express"
import { sendMessage,getMessages } from "../routControllers/messageroutController.js";
import isLogin from "../middleware/islogin.js";
const router=express.Router();

router.post('/send/:id',isLogin,sendMessage)
router.get('/:id',isLogin,getMessages);


export default router
