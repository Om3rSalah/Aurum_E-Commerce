import express from 'express';
import { addToCart , getCartItems , deleteCartItem , countCartItems , updateCartItemQuantity } from '../controllers/cart.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';



const router = express.Router();

router.use(protectRoute);

router.post('/add-to-cart' ,  addToCart);
router.get('/get-cart-items',   getCartItems);
router.delete('/delete-item/:id', deleteCartItem);
router.get('/count-cart-items' , countCartItems )
router.put('/update-cart-items' ,  updateCartItemQuantity);


export default router;