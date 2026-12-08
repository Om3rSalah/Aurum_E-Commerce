import prisma from '../config/db.js';


export const addToCart = async ( req , res ) =>{
    try{
        const { productId , color , size , quantity } = req.body;
        const user = req.user;


        // Getting a specifice variant
        const productVariant = await prisma.productVariant.findFirst({
            where:{
                productId:productId,
                color:color,
                size:size
            }
        })

        // Getting User Cart 
        const cart = await prisma.cart.findUnique({
            where:{
                userId:user.id
            }
        })


        // Creating the CartId
        const cartItem = await prisma.cartItem.create({
            data:{
                cartId:cart.id,
                variantId:productVariant.id,
                quantity:quantity
            }
        })

        res.status(201).json({ message:"item added to cart successfully" , cartItem:cartItem });

    }catch(err){
        res.status(500).json({ message:"Server Error" , err:err.message });
        console.log("Server Error" , err);
    }
}

export const getCartItems = async ( req , res ) => {
    try{
        const user = req.user;

        // Getting User's Cart
        const cart = await prisma.cart.findUnique({
            where:{
                userId:user.id,
            }
        })

        // Getting cart items with all the details
        const cartItems = await prisma.cartItem.findMany({
            where:{
                cartId:cart.id
            },
            include:{
                variant:{
                    include:{
                        product:{
                            include:{
                                images:{
                                    where:{
                                        isPrimary:true
                                    }
                                }
                                ,
                                category:true
                            }
                        }
                    }
                }
            }
        })

    const subtotal = cartItems.reduce((total, item) => {
    return total + Number(item.variant.price) * item.quantity;
}, 0);

        res.status(200).json( { subtotal: subtotal , cartItems:cartItems } );

    }catch(err){
        res.status(500).json({ message:"Server Error" , err:err.message });
        console.log("Server Error" , err);
    }
}


export  const deleteCartItem = async ( req , res ) => {
    try{
        const itemId = req.params.id;

        const deletedItem = await prisma.cartItem.delete({
            where:{
                id:itemId
            }
        })

        res.status(200).json({ message : " Item deleted successfully " , deletedItem : deletedItem })
    }catch(err){
        console.log(err)
    }
}

export const countCartItems = async ( req , res ) => {
    try{
        const user = req.user;

        // Getting User Cart
        const cart = await prisma.cart.findUnique({
            where:{
                userId:user.id
            }
        })

        // Counting the items
        const totalItems = await prisma.cartItem.count({
            where:{
                cartId:cart.id
            }
        })


        res.status(200).json({ totalItems: totalItems })
    }catch(err){
        console.log(err)
    }
}

export const updateCartItemQuantity = async ( req , res ) => {
    try{
        const updatedItems = []
        const data = req.body;


        for( const  item of data ){
            const itemUpdated = await prisma.cartItem.update({
                where:{
                    id: item.id
                },
                data:{
                    quantity: item.quantity
                },
                include:{
                variant:{
                    include:{
                        product:{
                            include:{
                                images:{
                                    where:{
                                        isPrimary:true
                                    }
                                }
                                ,
                                category:true
                            }
                        }
                    }
                }
            }
            })

            updatedItems.push(itemUpdated);
        }

        res.status(200).json({ updatedItems : updatedItems , message:" Cart updated successfully " });

    }catch(err){
        console.log(err)
        res.status(500).json({ message: " server error " })
    }
}