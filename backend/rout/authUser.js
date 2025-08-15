import express from 'express';
import { userRegister } from "../routControllers/userroutControler.js";
import  {userLogin}   from "../routControllers/userroutControler.js";
import  {userLogOut}   from "../routControllers/userroutControler.js";
const router=express.Router();


  router.post('/register',userRegister)
  router.post('/login',userLogin)
    router.post('/logout',userLogOut)
export default router;