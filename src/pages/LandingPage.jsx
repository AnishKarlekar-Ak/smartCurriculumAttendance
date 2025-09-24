import React from 'react';
import { Link } from 'react-router-dom';
import { LogIn, Info, Mail, Home as HomeIcon } from 'lucide-react';
import Button from '../components/common/Button/Button';

const LandingPage = () => {
  return (
    <>
      {/* Navbar Component */}
      <nav className="fixed top-0 z-10 w-full bg-white p-4 shadow-md backdrop-blur-sm backdrop-filter">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Attendance System
          </Link>
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-600 transition-colors hover:text-blue-600"
            >
              <HomeIcon className="h-5 w-5" />
              <span className="font-semibold">Home</span>
            </Link>
            <Link
              to="/about"
              className="flex items-center space-x-2 text-gray-600 transition-colors hover:text-blue-600"
            >
              <Info className="h-5 w-5" />
              <span className="font-semibold">About</span>
            </Link>
            <Link
              to="/contact"
              className="flex items-center space-x-2 text-gray-600 transition-colors hover:text-blue-600"
            >
              <Mail className="h-5 w-5" />
              <span className="font-semibold">Contact</span>
            </Link>
            <Link to="/login">
              <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 focus:ring-blue-500">
                <LogIn className="h-5 w-5" />
                <span className="font-semibold">Login</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Landing Page Content */}
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-8 text-center">
        <div className="max-w-3xl rounded-lg bg-white p-12 shadow-xl">
          <h1 className="mb-4 text-5xl font-extrabold text-blue-600">
            Attendance & Lecture Management
          </h1>
          <p className="mb-8 text-xl text-gray-700">
            Your free, serverless solution for schools.
          </p>
          <Link to="/login">
            <Button className="bg-blue-600 px-8 py-4 text-xl hover:bg-blue-700 focus:ring-blue-500">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default LandingPage;