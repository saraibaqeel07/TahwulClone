import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { Images } from '../assets/images'
import { svgIcon } from '../assets/images/svgs'

export default function Sidebar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(true)

  const menuItems = [
    { path: '/dashboard', icon: svgIcon.home, label: 'Dashboard' },
    { path: '/analytics', icon: svgIcon.perspectives, label: 'Perspectives' },
    { path: '/tasks', icon: svgIcon.tasks, label: 'Tasks' },
    { path: '/reports', icon: svgIcon.reports, label: 'Reports' },
    { path: '/users', icon: svgIcon.users, label: 'Users & Roles' },
  ]

  return (
    <div
      className={`bg-[#1D3557] relative text-white flex flex-col 
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64' : 'w-[92px]'}`}
    >
    
      <div className="flex items-center justify-between p-4 pb-0 pt-0 border-gray-700 mt-[-1px] relative">
        {isOpen && (
          <div className="flex items-center mt-[-10px] transition-opacity duration-300">
            <img
              src={Images.logo}
              alt="Taskful Logo"
              className="w-[100px] h-[100px] rounded-lg object-contain"
            />
          </div>
        )}

      
        <button
          className="absolute top-4 right-[-18px] w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-gray-200 transition-all duration-300 shadow-md"
          onClick={() => setIsOpen(!isOpen)}
        >
          <img
            src={Images.toggleArrow}
            alt="Toggle Sidebar"
            className={`w-5 h-5 object-contain transition-transform duration-300 ease-in-out ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>
      </div>

     
      <nav className="flex-1 p-2 space-y-2 px-6 mt-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3 p-3 rounded-lg
                transition-all duration-300 ease-out
                ${
                  isActive
                    ? 'bg-[#98AEC01A] text-white translate-x-1 shadow-sm'
                    : 'text-white hover:bg-[#98AEC01A] hover:translate-x-1'
                }`}
            >
              <span
              style={{marginLeft:!isOpen ? '3px' : ''}}
                className={`w-5 h-5 mt-1 transition-all duration-300 ease-out
                  ${
                    isActive
                      ? 'text-white scale-110'
                      : 'text-[#7B9FC3] group-hover:scale-105'
                  }`}
                dangerouslySetInnerHTML={{ __html: item.icon }}
              />

              {isOpen && (
                <span
                  className={`text-sm font-medium transition-all duration-300 ease-out
                    ${
                      isActive
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-90'
                    }`}
                >
                  {item.label}
                </span>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
