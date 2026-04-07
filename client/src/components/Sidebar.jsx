import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Share2, 
  Settings, 
  LogOut, 
  Activity,
  User,
  HeartPulse
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout, user } = useAuth();

    const navItems = user?.role === 'doctor' 
        ? [
            { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/doctor' },
            { icon: <FileText size={20} />, label: 'Patient Records', path: '/doctor/records' },
            { icon: <Settings size={20} />, label: 'Settings', path: '/doctor/settings' },
        ]
        : [
            { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/patient' },
            { icon: <FileText size={20} />, label: 'My Records', path: '/patient/records' },
            { icon: <Share2 size={20} />, label: 'Sharing', path: '/patient/sharing' },
            { icon: <HeartPulse size={20} />, label: 'Health Profile', path: '/patient/profile' },
            { icon: <Settings size={20} />, label: 'Settings', path: '/patient/settings' },
        ];

    return (
        <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0">
            <div className="p-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                    <Activity size={22} />
                </div>
                <span className="text-xl font-bold text-slate-800 tracking-tight">HealthVault</span>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium transition-all duration-200
                            ${isActive 
                                ? 'bg-medical-blue text-white shadow-md shadow-blue-500/20' 
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
                        `}
                    >
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-6 border-t border-slate-100">
                <div className="bg-slate-50 p-4 rounded-2xl mb-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 border border-slate-200">
                        <User size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate capitalize">{user?.role}</p>
                    </div>
                </div>
                <button 
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-500 font-medium hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
