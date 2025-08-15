import express from "express"
import isLogin from "../middleware/islogin.js"
import { getUserBySearch } from "../routControllers/userHandlerControler.js"
import { getCurrentChatters } from "../routControllers/userHandlerControler.js"
 const router=express.Router()

router.get('/search',isLogin,getUserBySearch)
router.get('/currentchatters',isLogin,getCurrentChatters)
 export default router