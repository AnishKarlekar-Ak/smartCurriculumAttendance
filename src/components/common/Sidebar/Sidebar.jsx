import React from 'react';
import {
  Home,
  Users,
  Calendar,
  BarChart,
  ClipboardList,
  Upload,
} from 'lucide-react';

const Sidebar = ({ userRole }) => {
  // Define navigation items based on the user's role
  const navItems = {
    student: [
      { name: 'Dashboard', icon: <Home />, path: '/student/dashboard' },
      {
        name: 'Attendance Report',
        icon: <ClipboardList />,
        path: '/student/attendance-report',
      },
      {
        name: 'Lecture Materials',
        icon: <Upload />,
        path: '/student/materials',
      },
    ],
    teacher: [
      { name: 'Dashboard', icon: <Home />, path: '/teacher/dashboard' },
      {
        name: 'Generate QR',
        icon: <Calendar />,
        path: '/teacher/qr-generator',
      },
      {
        name: 'Attendance View',
        icon: <BarChart />,
        path: '/teacher/attendance-view',
      },
      {
        name: 'Timetable',
        icon: <Calendar />,
        path: '/teacher/timetable',
      },
      {
        name: 'Materials',
        icon: <Upload />,
        path: '/teacher/materials',
      },
    ],
    college: [
      { name: 'Dashboard', icon: <Home />, path: '/college/dashboard' },
      {
        name: 'Manage Teachers',
        icon: <Users />,
        path: '/college/manage-teachers',
      },
      {
        name: 'Campus Settings',
        icon: <ClipboardList />,
        path: '/college/settings',
      },
    ],
  };

  return (
    <aside className="h-screen w-64 transform overflow-y-auto border-r border-gray-200 bg-white p-4 transition-transform duration-300 ease-in-out md:translate-x-0">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-blue-600">Admin Panel</h2>
      </div>
      <nav className="mt-8">
        {navItems[userRole]?.map((item, index) => (
          <a
            key={index}
            href={item.path}
            className="mb-2 flex items-center space-x-3 rounded-md p-3 text-gray-700 transition-colors hover:bg-gray-200 hover:text-blue-600"
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;