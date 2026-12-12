import express from "express"
import { login, logout, signup , updateUser , updatePassword } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";




const router = express.Router();

// router.use(arcjetProtection);



router.post('/signup' , signup); 
router.post('/login' , login); 
router.post('/logout' , logout); 
router.put('/update' , protectRoute , updateUser );
router.put('/update-password' , protectRoute , updatePassword );
router.get('/check' , protectRoute , (req , res) => res.status(200).json(req.user)); 


export default router;