import { create } from 'zustand';
import { api } from '../lib/axios.js';
import { useCartStore } from './useCartStore.js';
import { toast } from 'react-hot-toast';

export const useAuthStore = create(( set , get ) => ({
    user:null,

    // errors 
    LoginErrMessage:null,
    SignUpErrMessage:null,
    passwordErrMessage:false,

    // loading state
    isCheckingAuth: true,
    updatingUserData:false,


    setPasswordMatchErr:(value) => set({ passwordMatch : value }),

        authCheck: async() =>{
        try{
            const res = await api.get('/auth/check');
            set({ user: res.data })
            useCartStore.getState().getCountCartItems();
        }catch(err){
            set({ user: null })
        }finally{
            set({ isCheckingAuth : false })
        }
    },

    login: async (data) => {
        
        try{
            const res = await api.post('/auth/login',data)
            set({ user: res.data })
        }catch(err){
            set({ LoginErrMessage: err.response.data.message });
        }
    },

    signUp: async(data) =>{
        try{
            const res = await api.post('/auth/signup',data)
            set({ user: res.data })
        }catch(err){
            set({ SignUpErrMessage: err.response.data.message });
        }
    }, 
    logout: async() => {
        try{
            const res = await api.post('/auth/logout');
            set({ user: null})
        }catch(err){
            console.log(err)
        }
    },
    updateUser: async(data)=> {
        set({ updatingUserData: true });
        try{
            const res = await api.put('/auth/update',data);
            
            toast.success('User updated successfully');
            set({ user: res.data });
        }catch(err){
            console.log(err)
        } finally{
            set({ updatingUserData: false });
        }
    },
    updatePassword: async( data ) =>{
        try{

            const res = await api.put('/auth/update-password',data);
            toast.success(res.data.message);
        }catch(err){
            set({ passwordErrMessage: err.response.data.message });
            console.log(err)
        }finally{
            set({ updatingUserData: false });
        }
    }


}));