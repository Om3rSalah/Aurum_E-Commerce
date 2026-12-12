import React from 'react'
import { useState , useEffect } from 'react';
import { useNavigate , useSearchParams  } from 'react-router-dom';
import { Link , NavLink } from 'react-router-dom';
import './Header.css';
import { Search,  ShoppingBag } from 'lucide-react';
import { FaRegUser } from "react-icons/fa";
import { useAuthStore } from '../../../Store/useAuthStore';
import { useCartStore } from '../../../Store/useCartStore';
import AccountDropdown from './AccountDropdown';


export default function Header() {
  const { user  } = useAuthStore();
  const { totalItems , getCountCartItems , addToCart , cartItems } = useCartStore();
  const [ toggleDropDown , setToggleDropDown ] = useState(false);

  useEffect(() => {
    getCountCartItems();
  }, [addToCart , cartItems]);

  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
const navigate = useNavigate();

const handleSearch = (e) => {
  e.preventDefault();

  const params = new URLSearchParams();

  if (search.trim()) {
    params.set('search', search.trim());
  }

  navigate(`/shop?${params.toString()}`);
};

  return (
    <div className='sticky w-full top-0 z-50 backdrop-blur-xs bg-gray-50/95 ' >
      {/* sales Header */}
      <div className='bg-indigo-700 text-center'>
        <p className='text-white text-xs py-1 font-semibold '> Free shipping on orders over $75 | Easy 30-day returns </p>
      </div>
      {/* Header */}
      <div className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-40">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="font-semibold text-2xl tracking-tight text-gray-900">AURUM.</span>
            </Link>

            {/* Links */}
            <nav className="hidden md:flex items-center gap-6 text-base font-semibold text-gray-700">
              <NavLink to="/" className=" hover:text-indigo-700  transition-colors">Home</NavLink>
              <NavLink to="/shop" className="hover:text-indigo-700 transition-colors">Shop</NavLink>
              <NavLink to="/collections" className="hover:text-indigo-700 transition-colors">Collections</NavLink>
              <NavLink to="/women" className="hover:text-indigo-700 transition-colors">Women</NavLink>
              <NavLink to="/men" className="hover:text-indigo-700 transition-colors">Men</NavLink>
              <NavLink to="/sale" className="hover:text-indigo-700 transition-colors">Sale</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            
            <form
                onSubmit={handleSearch}
                className="relative hidden lg:block w-64"
              >
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                  <Search size={18} />
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search clothing, essentials..."
                  className="w-full pl-9 pr-4 py-2 text-sm bg-indigo-50 focus:border border-indigo-700 outline-0 rounded-full duration-300 focus:bg-white transition-all"
                />
              </form>

            {/* Cart */}
            {user ? <Link to={'/cart'} className="text-gray-700 cursor-pointer rounded-xl hover:text-indigo-700 transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-1.5 -right-2 bg-indigo-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            </Link> : null }

            {/* Profile Pic or sign in*/}
            { user ? (
              <div  onClick={() => setToggleDropDown(!toggleDropDown)} className={`w-9 h-9 rounded-full flex justify-center items-center overflow-hidden  hover:text-indigo-700 transition-colors cursor-pointer 
              ${ toggleDropDown ? 'text-indigo-700' : null  } `}>
              <FaRegUser size={20} />
              { toggleDropDown ? <AccountDropdown /> : null }
            </div>
            ): (
              <div className='flex items-center justify-center font-semibold text-sm'>
                <Link className='text-sm text-gray-600 mr-1 hover:text-indigo-700 ' to='/login'> Login </Link>
                <span className='text-gray-400' > / </span>
                <Link to='/create-account' className=' text-sm text-gray-600 bg-indigo-50 p-1 ml-1 rounded-sm hover:text-indigo-700 '> SignUp </Link>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  )
}
