import React, { useState } from 'react';
import { Search, FileText, Calendar, User, ExternalLink, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorRecords = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const recentRecords = [
        { id: 1, patient: 'John Doe', title: 'Cardiology Report', date: '2024-03-15', type: 'Report' },
        { id: 2, patient: 'Alice Smith', title: 'Blood Work', date: '2024-03-10', type: 'Lab' },
        { id: 3, patient: 'Robert Brown', title: 'MRI Scan', date: '2024-03-05', type: 'Image' },
    ];

    return (
        <div className="space-y-10">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2 font-heading tracking-tight uppercase">Patient Records Archive</h2>
                <p className="text-slate-500 font-medium">Search and review previously authorized medical records.</p>
            </div>

            {/* Search Bar */}
            <div className="bg-white p-4 rounded-3xl shadow-soft border border-slate-100 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                        type="text"
                        placeholder="Search by patient name, record ID, or diagnosis..."
                        className="input-field pl-14 w-full py-4"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="btn-secondary flex items-center gap-2 px-8">
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* History Table */}
            <div className="bg-white rounded-[2.5rem] shadow-soft border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-50">
                    <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Access History</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Patient</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Record Title</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date Accessed</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                                <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentRecords.map((record) => (
                                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 text-xs font-bold">
                                                {record.patient[0]}
                                            </div>
                                            <span className="font-bold text-slate-900">{record.patient}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="font-medium text-slate-700">{record.title}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm text-slate-500 font-medium">{record.date}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                                            {record.type}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <button className="text-medical-blue hover:scale-110 transition-transform">
                                            <ExternalLink size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorRecords;
