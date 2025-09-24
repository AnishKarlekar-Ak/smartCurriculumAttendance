import React from 'react';
import { LogOut, User, Menu } from 'lucide-react';
import Button from './Button';

const Navbar = ({ userRole, onLogout }) => {
  // Logic to dynamically display the user's role
  const getRoleTitle = (role) => {
    switch (role) {
      case 'student':
        return 'Student Portal';
      case 'teacher':
        return 'Teacher Dashboard';
      case 'college':
        return 'College Admin';
      default:
        return 'Attendance System';
    }
  };

  return (
    <nav className="flex items-center justify-between p-4 shadow-md bg-white">
      <div className="flex items-center space-x-2">
        <Menu className="h-6 w-6 text-gray-600 md:hidden" />
        <h1 className="text-xl font-bold text-gray-800">{getRoleTitle(userRole)}</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button className="bg-transparent text-gray-600 hover:bg-gray-100">
          <User className="h-5 w-5 mr-2" />
          <span>Profile</span>
        </Button>
        <Button onClick={onLogout} className="bg-red-500 hover:bg-red-600">
          <LogOut className="h-5 w-5 mr-2" />
          <span>Logout</span>
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;