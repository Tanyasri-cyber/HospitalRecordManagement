import React from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { Search, Bell, User } from 'lucide-react';

const DashboardLayout = ({ children }) => {
    const { user } = useAuth();
    
    return (
        <div className="flex bg-[#fcfdfe] min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-y-auto max-h-screen">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-4 flex items-center justify-between">
                    <div className="relative w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search records, diagnoses, doctors..." 
                            className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-medical-blue/20 transition-all font-medium"
                        />
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-400 transition-colors">
                            <Bell size={20} />
                        </button>
                        <div className="h-8 w-[1px] bg-slate-100 mx-2" />
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900 leading-none mb-1">{user?.name}</p>
                                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white border-2 border-white shadow-soft">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
