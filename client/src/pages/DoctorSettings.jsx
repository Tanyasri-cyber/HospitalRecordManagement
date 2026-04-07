import React from 'react';
import { Settings, Lock, Bell, Moon, Languages, Shield, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DoctorSettings = () => {
    const { logout, user } = useAuth();

    const sections = [
        { 
            title: 'Professional Profile', 
            icon: <User size={20} />, 
            items: [
                { label: 'Update Credentials', description: 'Manage your medical license and certifications.' },
                { label: 'Hospital Affiliations', description: 'Current: Central Health Hospital' }
            ]
        },
        { 
            title: 'Account Security', 
            icon: <Lock size={20} />, 
            items: [
                { label: 'Change Password', description: 'Update your login password regularly for safety.' },
                { label: 'Two-Factor Authentication', description: 'Add an extra layer of security to your account.', active: true }
            ]
        },
        { 
            title: 'Notifications', 
            icon: <Bell size={20} />, 
            items: [
                { label: 'Patient Access Alerts', description: 'Get notified when a patient grants you access.' },
                { label: 'System Updates', description: 'Important announcements about HealthVault.' }
            ]
        }
    ];

    return (
        <div className="max-w-4xl space-y-10">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-1 font-heading tracking-tight uppercase">Professional Settings</h2>
                <p className="text-slate-500 font-medium">Control your account, accessibility, and notifications.</p>
            </div>

            <div className="space-y-6">
                {sections.map((section, idx) => (
                    <div key={idx} className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-slate-100 overflow-hidden">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                                {section.icon}
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg uppercase tracking-tight">{section.title}</h3>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {section.items.map((item, i) => (
                                <div key={i} className="py-6 flex items-center justify-between group first:pt-0 last:pb-0">
                                    <div className="flex-1">
                                        <p className="font-bold text-slate-800 group-hover:text-medical-blue transition-colors uppercase tracking-tight text-sm">{item.label}</p>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.description}</p>
                                    </div>
                                    <button className="px-5 py-2 rounded-xl bg-slate-50 text-slate-900 font-bold text-sm hover:bg-slate-100 transition-all border border-slate-100">
                                        Configure
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <button 
                    onClick={logout}
                    className="w-full bg-red-50 text-red-600 p-6 rounded-[2rem] font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-all border border-red-100 border-dashed"
                >
                    <LogOut size={20} /> Terminate Current Session
                </button>
            </div>
        </div>
    );
};

export default DoctorSettings;
