import { create } from 'zustand';
import { api } from '../lib/axios.js';
import toast from 'react-hot-toast';




export const useCartStore = create(( set , get ) => ({
    cartItems:[],
    isGettingItems: true,
    totalItems:null,
    isdeletingItem:false,


    setCartItems:(value) => set({ cartItems : value }),


    addToCart: async (data) => {
        try{
            const res = await api.post('/cart/add-to-cart',data);
            toast.success(`Item added to cart successfully!`)
            get().getCountCartItems();
        }catch(err){
            toast.error('Failed to add item to cart.')
            console.log(err)
        }
    } , 

    getCartItems: async() =>{
        set({ isGettingItems: true });
        try{
            const res = await api.get('cart/get-cart-items');
            set({ cartItems : res.data.cartItems , isGettingItems: false })

        }catch(err){
            toast.error('Failed to add item to cart.')
            console.log(err)
            set({ cartItems : null , isGettingItems: false })
        }
    }, 

    deleteItem: async(id)=>{
        set({ isdeletingItem: true });
        try{
            const cartItems = get().cartItems;
            const res = await api.delete(`cart/delete-item/${id}`)
            set({ isdeletingItem: false });
            toast.success(res.data.message);
            get().setCartItems(cartItems.filter(item => item.id !== id));
        }catch(err){
            toast.error('Failed to delete item from cart.')
            console.log(err)
            set({ isdeletingItem: false });
        }
    },

    getCountCartItems: async() =>{
        try{
            const res = await api.get('cart/count-cart-items');
            set({ totalItems : res.data.totalItems })
        }catch(err){
            console.log(err.response.data.message)
            
        }
    }, 
    updateCartItemQuantity: async(data) =>{
        set({ isGettingItems: true });
        try{
            const res = await api.put('cart/update-cart-items',data);
            set({ cartItems : res.data.updatedItems , isGettingItems: false })
        }catch(err){
            console.log(err)
            set({ isGettingItems: false })
        }
    }
}));