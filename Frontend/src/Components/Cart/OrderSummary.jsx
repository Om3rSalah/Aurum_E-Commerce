import React from 'react';
import { BiSolidCheckShield } from "react-icons/bi";
import { MdLock } from "react-icons/md";
import { useCartStore } from '../../../Store/useCartStore';
import { Link } from 'react-router-dom';

export default function OrderSummary({ subtotal, shipping, tax, total }) {
  const { totalItems , updateCartItemQuantity , cartItems } = useCartStore();

  const data = cartItems.map( item => ({ id: item.id , quantity: item.quantity }))


  const handleUpdateCartItems = (data) =>{
    updateCartItemQuantity(data);
  }
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6  space-y-6">
      <h3 className="font-bold text-gray-900 text-base  pb-3">
        Order Summary
      </h3>

      {/* تفاصيل الأسعار */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({totalItems} item{totalItems > 1 ? 's' : ''})</span>
          <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Estimated Shipping</span>
          <span className="font-bold text-emerald-600">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Estimated Sales Tax</span>
          <span className="font-bold text-gray-900">${tax.toFixed(2)}</span>
        </div>
      </div>

      {/* المجموع الكلي */}
      <div className='bg-indigo-100/20 px-3 py-2 rounded-xl '>
        <div className=" pt-4 flex justify-between items-center">
        <span className="text-sm font-bold text-gray-900 ">Total Amount</span>
        <span className="text-xl font-bold text-[#3525cd]">${total.toFixed(2)}</span>
      </div>
      <p className="text-[13px] font-semibold text-gray-600 leading-tight">Includes VAT and all local handling fees</p>

      </div>
      {/* أزرار الدفع */}
      <Link onClick={() => handleUpdateCartItems(data)} to="/checkout" className="space-y-2 pt-2">
        <button  className="w-full bg-[#3525cd] hover:bg-[#2a1cb2] text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-md shadow-indigo-100 cursor-pointer">
          Proceed to Checkout
        </button>
        
      </Link>

      {/* شعارات الأمان */}
      <div className="pt-2 text-center space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">GUARANTEED SAFE CHECKOUT</span>
        <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-gray-600 bg-gray-50 py-2 rounded-lg">
          <span>VISA</span> • <span>MASTERCARD</span> • <span>AMEX</span> • <span>PAYPAL</span> • <span>APPLE PAY</span>
        </div>
      </div>


    </div>
  );
}