import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';

export default function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gray-900 text-white h-screen w-64 p-6 fixed top-0 left-0 flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-bold mb-6">SkillPath</h2>

        {/* Avatar + Dropdown */}
        <Menu as="div" className="relative inline-block w-full text-left mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="text-sm flex-1">
              <p className="text-white font-semibold">{user?.username}</p>
              <p className="text-gray-400 text-xs truncate">{user?.email}</p>
            </div>
            <Menu.Button className="text-gray-400 hover:text-white">
              <ChevronDownIcon className="w-4 h-4" />
            </Menu.Button>
          </div>

          <Menu.Items className="absolute left-0 mt-2 w-48 origin-top bg-white rounded shadow-lg ring-1 ring-black/5 z-50">
            <div className="px-4 py-2 text-sm text-gray-700">
              <Menu.Item>
                {({ active }) => (
                  <Link to="/profile" className={`block ${active ? 'text-blue-600' : ''}`}>
                    👤 Profile
                  </Link>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <Link to="/settings" className={`block mt-1 ${active ? 'text-blue-600' : ''}`}>
                    ⚙️ Settings
                  </Link>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={handleLogout}
                    className={`block mt-2 text-left w-full text-red-600 ${active ? 'underline' : ''}`}
                  >
                    🚪 Logout
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Menu>

        {/* Navigation Links */}
        <ul className="space-y-4">
          <li><Link to="/dashboard" className="hover:text-blue-400">🏠 Dashboard</Link></li>
          <li><Link to="/goals" className="hover:text-blue-400">🎯 My Goals</Link></li>
          <li><Link to="/reminders" className="hover:text-blue-400">⏰ Reminders</Link></li>
          <li><Link to="/bookmarks" className="hover:text-blue-400">⭐ Bookmarks</Link></li>
          <li><Link to="/timeline" className="hover:text-blue-400">📅 Timeline</Link></li>
        </ul>
      </div>
    </div>
  );
}
