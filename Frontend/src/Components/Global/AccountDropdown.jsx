
import { Settings, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../../Store/useAuthStore';
import { FaRegUser } from "react-icons/fa";
import { useNavigate   } from 'react-router-dom';

export default function AccountDropdown() {
  const { user ,  logout} = useAuthStore();
  const navigate  = useNavigate();

  const handleLogout =  async ()=>{
     await logout();
    navigate('/login');
  }

  return (
    <div
      id="account-dropdown"
      role="menu"
      aria-labelledby="account-menu-button"
      aria-orientation="vertical"
      className="absolute right-3 top-22 z-50 mt-3 w-[252px] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg"
    >
      {/* User Identity Header */}
      <div className="flex items-center gap-3 px-4 py-3.5">
        <FaRegUser size={20}  className='text-gray-700'/>
        

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-indigo-700 font-semibold leading-tight text-gray-900">
            {`${user?.firstName || 'User'} ${user?.lastName || ''}`}
          </p>

          <p className="mt-0.5 truncate text-xs text-gray-500">
            {user?.email || ''}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-gray-200" />

      {/* Menu Items */}
      <div className="flex flex-col gap-0.5 p-1.5">
        <Link
          to={`/settings`}
          role="menuitem"
          className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
        >
          <Settings size={18} className="text-gray-500" />
          <span>Settings</span>
        </Link>

        <button
          type="button"
          role="menuitem"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
