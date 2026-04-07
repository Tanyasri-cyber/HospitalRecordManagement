import React, { useState } from 'react';
import { Search, ShieldAlert, Users, History, Activity, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorOverview = () => {
    const [token, setToken] = useState('');

    const handleSearchToken = (e) => {
        e.preventDefault();
        if (token) {
            window.location.href = `/records/shared/${token}`;
        }
    };

    return (
        <>
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-2 font-heading tracking-tight uppercase">Medical Command Center</h2>
                <p className="text-slate-500 font-medium">Access patient records securely using an authorized token.</p>
            </div>

            {/* Token Search Section */}
            <div className="max-w-4xl mb-16">
                <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-soft border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-medical-blue/5 rounded-full -mr-20 -mt-20 blur-3xl" />
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-medical-blue/10 text-medical-blue rounded-2xl flex items-center justify-center">
                                <ShieldAlert size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">Secure Token Access</h3>
                                <p className="text-sm text-slate-500 font-medium">Enter the temporary access token provided by the patient.</p>
                            </div>
                        </div>

                        <form onSubmit={handleSearchToken} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="text" 
                                    value={token}
                                    onChange={(e) => setToken(e.target.value)}
                                    placeholder="Enter access token (e.g. 5f3d...)"
                                    className="input-field pl-14 py-5 text-lg font-mono tracking-wider placeholder:tracking-normal placeholder:font-sans"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary px-8 py-5 text-lg flex items-center justify-center gap-2">
                                Verify Access <ChevronRight size={22} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <DoctorStatCard 
                    icon={<Users className="text-purple-600" />}
                    label="Recent Patients"
                    value="12"
                    trend="+2 this week"
                />
                <DoctorStatCard 
                    icon={<History className="text-blue-600" />}
                    label="Active Sessions"
                    value="4"
                    trend="Expiring soon"
                />
                <DoctorStatCard 
                    icon={<Clock className="text-medical-teal" />}
                    label="Last Accessed"
                    value="2h ago"
                    trend="John Doe"
                />
            </div>

            {/* Recent History */}
            <div className="max-w-5xl">
                <div className="flex items-center justify-between mb-6 px-2">
                    <h4 className="text-xl font-bold text-slate-800 uppercase tracking-tight font-heading">Recent Consultations</h4>
                    <button className="text-medical-blue text-sm font-bold hover:underline">View All History</button>
                </div>
                
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-6 rounded-[1.5rem] flex items-center justify-between shadow-soft border border-slate-100 hover:border-medical-blue/30 transition-all group"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 font-bold uppercase text-xs">
                                    P{i}
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-900 group-hover:text-medical-blue transition-colors">Patient #{1024 + i}</h5>
                                    <p className="text-xs text-slate-500 font-medium">Accessed on Today • 14:30 PM</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider">Active</span>
                                <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </>
    );
};

const DoctorStatCard = ({ icon, label, value, trend }) => (
    <div className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 group hover:scale-[1.02] transition-all">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:shadow-soft transition-all duration-300">
            {icon}
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{label}</p>
        <p className="text-3xl font-bold text-slate-900 mb-2">{value}</p>
        <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            {trend}
        </p>
    </div>
);

export default DoctorOverview;
