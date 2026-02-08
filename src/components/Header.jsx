import { Search, Bell, User,ChevronDown, LogOut, Settings }  from 'lucide-react'
import { useState } from 'react';
import { Images } from '../assets/images';


export default function Header() {
    const [open, setOpen] = useState(false);
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 ml-10">
        <div className="flex items-center gap-2 bg-[#F5F8FA] border border-[#E0E8ED] rounded-xl px-3 py-2 flex-1 max-w-md">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="bg-[#F5F8FA] outline-none p-1 text-sm flex-1"
          />
        </div>
      </div>

   <div className="relative flex items-center gap-4">
      {/* Notification */}
      <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
         <img
          src={Images.bellicon}
          alt="profile"
          className="w-4 h-4  object-cover"
        />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      </button>

      {/* Profile */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 px-3 py-2 rounded-full hover:bg-gray-100 transition bg-[#F9FAFA]"
      >
        <img
          src={Images.profile}
          alt="profile"
          className="w-9 h-9 rounded-full object-cover"
        />

        <span className="text-sm font-medium text-gray-800">
          Mohamed
        </span>

        <ChevronDown
          size={16}
          className={`text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-[9999] right-0 top-14 w-52 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden animate-fadeIn">
          <div className="px-4 py-3 border-b">
            <p className="text-sm font-semibold text-gray-800">
              Muhammad Museed
            </p>
            <p className="text-xs text-gray-500">
              museed@email.com
            </p>
          </div>

          <div className="py-2">
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              <User size={16} />
              Profile
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              <Settings size={16} />
              Settings
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
    </header>
  )
}
