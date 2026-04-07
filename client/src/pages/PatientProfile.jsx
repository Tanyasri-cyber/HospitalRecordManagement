import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Heart, Activity, Phone, MapPin, Calendar, Edit3 } from 'lucide-react';
import { motion } from 'framer-motion';

const PatientProfile = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4 border-b border-slate-100">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-1 font-heading uppercase tracking-tight">Health Profile</h2>
                    <p className="text-slate-500 font-medium">Your personal health data and medical associations.</p>
                </div>
                <button className="btn-secondary flex items-center gap-2">
                    <Edit3 size={18} /> Update Profile
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Account Details */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-soft border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-medical-blue to-blue-600 rounded-3xl flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-xl shadow-blue-500/20">
                            {user?.name?.[0]}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">{user?.name}</h3>
                        <p className="text-slate-400 font-medium text-sm mb-6 uppercase tracking-widest">{user?.role}</p>
                        
                        <div className="space-y-4 w-full">
                            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 text-left">
                                <Mail className="text-slate-400" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Email</p>
                                    <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
                                </div>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 text-left">
                                <Calendar className="text-slate-400" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Join Date</p>
                                    <p className="text-sm font-bold text-slate-900 truncate">March 2024</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[2rem] text-white">
                        <h4 className="font-bold flex items-center gap-2 mb-4">
                            <Shield size={18} className="text-medical-teal" /> 
                            Identity Verified
                        </h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Your account is secured with multi-factor authentication and blockchain verification.
                        </p>
                    </div>
                </div>

                {/* Health Information Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 content-start">
                    <HealthInfoCard 
                        label="Blood Group" 
                        value="O Positive (O+)" 
                        icon={<Heart className="text-red-500" size={20} />} 
                        bg="bg-red-50"
                    />
                    <HealthInfoCard 
                        label="Primary Conditions" 
                        value="Asthma, Seasonal Allergies" 
                        icon={<Activity className="text-orange-500" size={20} />} 
                        bg="bg-orange-50"
                    />
                    <HealthInfoCard 
                        label="Emergency Contact" 
                        value="Jane Smith (+1 555-1234)" 
                        icon={<Phone className="text-blue-500" size={20} />} 
                        bg="bg-blue-50"
                    />
                    <HealthInfoCard 
                        label="Current Medications" 
                        value="Inhaler (on-demand), Cetirizine 10mg" 
                        icon={<MapPin className="text-purple-500" size={20} />} 
                        bg="bg-purple-50"
                    />

                    <div className="md:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-soft border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                             Full Medical Context
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {['Weight: 72kg', 'Height: 182cm', 'BMI: 21.7', 'Smoker: No'].map((info, i) => (
                                <div key={i} className="bg-slate-50 p-4 rounded-2xl flex items-center justify-center text-center">
                                    <p className="text-sm font-bold text-slate-700">{info}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HealthInfoCard = ({ label, value, icon, bg }) => (
    <div className={`p-8 rounded-[2.5rem] bg-white shadow-soft border border-slate-100 group hover:border-medical-blue/30 transition-all`}>
        <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            {icon}
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{label}</p>
        <h4 className="text-lg font-bold text-slate-900 leading-tight">{value}</h4>
    </div>
);

export default PatientProfile;
