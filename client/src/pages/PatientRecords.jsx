import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, FileText, Download, Calendar, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const PatientRecords = () => {
    const [records, setRecords] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchRecords = async () => {
            try {
                const res = await axios.get('/api/records');
                setRecords(res.data.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchRecords();
    }, []);

    const filteredRecords = records.filter(r => 
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-1">My Medical Records</h2>
                    <p className="text-slate-500 font-medium">Access and manage all your stored health documents.</p>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-2xl shadow-soft border border-slate-100 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search records by title, description..."
                        className="input-field pl-12 w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="btn-secondary flex items-center gap-2">
                    <Filter size={18} /> Filter
                </button>
            </div>

            {/* Records List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecords.length > 0 ? filteredRecords.map((record, index) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={record._id}
                        className="bg-white rounded-3xl p-6 shadow-soft border border-slate-100 hover:border-medical-blue/30 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <FileText size={24} />
                            </div>
                            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                {record.type}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">{record.title}</h3>
                        <p className="text-slate-500 text-sm line-clamp-2 mb-4">
                            {record.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                <Calendar size={14} />
                                {new Date(record.date).toLocaleDateString()}
                            </div>
                            {record.fileURL && (
                                <a 
                                    href={record.fileURL} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-medical-blue hover:text-blue-700 transition-colors"
                                >
                                    <Download size={18} />
                                </a>
                            )}
                        </div>
                    </motion.div>
                )) : (
                    <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                        <FileText className="mx-auto text-slate-300 mb-4" size={48} />
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No records found</h3>
                        <p className="text-slate-500">Try adjusting your search or upload a new record.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientRecords;
