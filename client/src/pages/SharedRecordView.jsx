import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Timeline from '../components/Timeline';
import { ShieldCheck, Calendar, Clock, ArrowLeft, Lock, FileText, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const SharedRecordView = () => {
    const { token } = useParams();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSharedRecords = async () => {
            try {
                const res = await axios.get(`/api/records/shared/${token}`);
                setRecords(res.data.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Invalid or expired access token');
            } finally {
                setLoading(false);
            }
        };

        fetchSharedRecords();
    }, [token]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-4">
                    <Activity className="animate-pulse text-medical-blue" size={48} />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Decrypting Records...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 p-8 text-center">
                <div className="max-w-md">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <Lock size={36} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Access Denied</h2>
                    <p className="text-slate-600 mb-8">{error}</p>
                    <Link to="/" className="btn-primary">Return to Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcfdfe]">
            {/* Header */}
            <header className="bg-white border-b border-slate-100 px-8 py-6 sticky top-0 z-50 shadow-sm">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-400 transition-all border border-slate-100">
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h1 className="text-xl font-bold text-slate-900">Patient Recorded Vault</h1>
                                <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                                    <ShieldCheck size={10} /> Verified
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium flex items-center gap-4">
                                <span className="flex items-center gap-1"><Clock size={12} /> External Access Session</span>
                                <span className="flex items-center gap-1"><Calendar size={12} /> Oct 12, 2024</span>
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <div className="bg-medical-blue/5 border border-medical-blue/10 px-4 py-2 rounded-xl flex items-center gap-3 text-slate-600">
                            <div className="w-8 h-8 bg-medical-blue rounded-full flex items-center justify-center text-white">
                                <FileText size={16} />
                            </div>
                            <span className="text-sm font-bold">{records.length} Shared Records</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-8 py-16">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 bg-medical-blue/10 p-8 rounded-[2.5rem] flex flex-col md:flex-row md:items-center gap-8 border border-medical-blue/5"
                >
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-medical-blue shadow-sm">
                        <Lock size={32} />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-xl font-bold text-slate-900 mb-1">You are viewing a shared medical timeline</h4>
                        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl"> This access is temporary and will expire automatically. You can download the records or view them in chronological order below. </p>
                    </div>
                    <button className="btn-primary whitespace-nowrap">Download All PDF</button>
                </motion.div>

                <Timeline records={records} />
                
                <footer className="mt-20 py-12 border-t border-slate-100 text-center">
                    <p className="text-sm text-slate-400 font-medium">© 2024 HealthVault Security Layer. All data is end-to-end encrypted.</p>
                </footer>
            </main>
        </div>
    );
};

export default SharedRecordView;
