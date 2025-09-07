import { React, useState } from 'react'
import { Home as HomeIcon, User as UserIcon, Menu, X } from "lucide-react";
import { Link} from 'react-router-dom';
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);



  return (
    <header>
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Logo / Brand with Icon */}
          <div className="flex items-center space-x-2">
            <HomeIcon className="w-6 h-6 text-blue-600" />
            <Link to='/' className="text-2xl font-bold text-blue-600">Propertyfinder</Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6">
            <Link to='/'

              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition duration-200"
            >
              <HomeIcon className="w-5 h-5" />
              Home
            </Link>
            <Link to='/login'

              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition duration-200"
            >
              <UserIcon className="w-5 h-5" />
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-blue-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-4">
            <Link to='/'
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition duration-200"
            >
              <HomeIcon className="w-5 h-5" />
              Home
            </Link>
            <Link to='/login'
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition duration-200"
            >
              <UserIcon className="w-5 h-5" />
              Login
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
