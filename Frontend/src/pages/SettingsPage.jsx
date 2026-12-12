
import { useState , useEffect} from 'react';
import { LogOut } from 'lucide-react';
import { useAuthStore } from '../../Store/useAuthStore';
import { useNavigate   } from 'react-router-dom';


export default function SettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const { user , updateUser , updatePassword , passwordErrMessage ,logout } = useAuthStore();
  const navigate = useNavigate();
  const [ passwordMatchErr , setPasswordMatchErr ] = useState(false);

  
  const [ dataForm , setDataForm ] = useState({
    firstName : user.firstName,
    lastName : user.lastName,
    email : user.email,
    phone : user.phone
  })

  
  const [ passwordForm , setPasswordForm ] = useState({
    currentPassword : "",
    newPassword : "",
    confirmPassword : ""
  })

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  },[])

    const handleLogout =  async ()=>{
     await logout();
    navigate('/login');
  }


  const handleSubmit = async(e) => {
    e.preventDefault();
    updateUser(dataForm);
  }

   const handleChangePassword = async(e) => {
    e.preventDefault();

        if( passwordForm.newPassword !== passwordForm.confirmPassword ) {
                setPasswordMatchErr(true);
                return;
            }
            setPasswordMatchErr(false);
    updatePassword(passwordForm);
  }



  const handleDataChange = (e) => {
    setDataForm((prev) => ({...prev, [e.target.name] : e.target.value }));
  };
    const handlePasswordChange = (e) => {
    setPasswordForm((prev) => ({...prev, [e.target.name] : e.target.value }));
  };


  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 md:px-8 md:py-16">
      {/* Page Title */}
      <div className="mb-8 md:mb-10">
        <h1 className="text-2xl  font-semibold tracking-tight text-gray-900 md:text-3xl">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500 md:text-base">
          Manage your personal details, password, and session preferences.
        </p>
      </div>

      <div className="space-y-6">

        {/* Personal Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Personal Information
            </h2>

            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className="rounded-lg border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 active:scale-95"
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          <form className="space-y-5">
            
            
            {/* Frist Name */}
            <div className="grid grid-cols-1 items-center gap-1 border-b border-gray-100 py-2 sm:grid-cols-3 sm:gap-4">
              <label htmlFor="full-name" className="text-sm text-gray-500">
                first Name
              </label>
              <div className="sm:col-span-2">
                <input
                  onChange={ (e) => handleDataChange(e) }
                  name='firstName'
                  id="first-name"
                  type="text"
                  value={dataForm.firstName}
                  readOnly={!isEditing}
                  className="w-full border-0 bg-transparent p-0 text-sm text-gray-900 outline-none focus:ring-0 read-only:cursor-default"
                />
              </div>
            </div>

            {/* Last Name */}
            <div className="grid grid-cols-1 items-center gap-1 border-b border-gray-100 py-2 sm:grid-cols-3 sm:gap-4">
              <label htmlFor="full-name" className="text-sm text-gray-500">
                Last Name
              </label>
              <div className="sm:col-span-2">
                <input
                 onChange={ handleDataChange }
                 name='lastName'
                  id="last-name"
                  type="text"
                  value={dataForm.lastName}
                  readOnly={!isEditing}
                  className="w-full border-0 bg-transparent p-0 text-sm text-gray-900 outline-none focus:ring-0 read-only:cursor-default"
                />
              </div>
            </div>

            {/* Email */}
            <div className="grid grid-cols-1 items-center gap-1 border-b border-gray-100 py-2 sm:grid-cols-3 sm:gap-4">
              <label htmlFor="email-address" className="text-sm text-gray-500">
                Email Address
              </label>
              <div className="sm:col-span-2">
                <input
                onChange={ handleDataChange }
                name='email'
                  id="email-address"
                  type="email"
                  value={dataForm.email}
                  readOnly={!isEditing}
                  className="w-full border-0 bg-transparent p-0 text-sm text-gray-900 outline-none focus:ring-0 read-only:cursor-default"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="grid grid-cols-1 items-center gap-1 py-2 sm:grid-cols-3 sm:gap-4">
              <label htmlFor="phone-number" className="text-sm text-gray-500">
                Phone Number
              </label>
              <div className="sm:col-span-2">
                <input
                onChange={ handleDataChange }
                  id="phone-number"
                  name='phone'
                  type="tel"
                  value={dataForm.phone}
                  readOnly={!isEditing}
                  className="w-full border-0 bg-transparent p-0 text-sm text-gray-900 outline-none focus:ring-0 read-only:cursor-default"
                />
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  onClick={ handleSubmit }
                  className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                >
                  Save Changes
                </button>
              </div>
            )}
          </form>
        </section>

        {/* Password & Security */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Password &amp; Security
          </h2>

          <form className="space-y-5">
            <div>
              <label htmlFor="current-password" className="mb-1.5 block text-sm text-gray-500">
                Current Password
              </label>
              <input
              onChange={handlePasswordChange}
                id="current-password"
                name="currentPassword"
                type="password"
                placeholder="Enter current password"
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />

              {passwordErrMessage && (
                <p className="text-sm text-red-500">{passwordErrMessage}</p>
              )}

            </div>

            <div>
              <label htmlFor="new-password" className="mb-1.5 block text-sm text-gray-500">
                New Password
              </label>
              <input
                onChange={handlePasswordChange}
                id="new-password"
                name="newPassword"
                type="password"
                placeholder="Enter new password"
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />

              { passwordMatchErr && (
                <p className="text-sm text-red-500">New password and confirm password do not match</p>
              )}
            </div>

            <div>
              <label htmlFor="confirm-password" className="mb-1.5 block text-sm text-gray-500">
                Confirm New Password
              </label>
              <input
                name="confirmPassword"
                id="confirm-password"
                onChange={handlePasswordChange}
                type="password"
                placeholder="Confirm new password"
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"

                onClick={ handleChangePassword }
                className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 active:scale-95"
              >
                Change Password
              </button>
            </div>
          </form>
        </section>

        {/* Account Actions */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Account Actions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Sign out of your AURUM account on this device.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 active:scale-95"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </section>

      </div>
    </main>
  );
}
