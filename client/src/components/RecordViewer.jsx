import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Calendar, User, Tag, ShieldCheck, Activity } from 'lucide-react';

const RecordViewer = ({ record, onClose }) => {
    if (!record) return null;

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-slate-900/60 backdrop-blur-md"
        >
            <motion.div 
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                className="bg-white rounded-[3rem] w-full max-w-6xl h-full flex flex-col md:flex-row overflow-hidden shadow-2xl"
            >
                {/* File Preview Area */}
                <div className="flex-1 bg-slate-50 relative flex items-center justify-center overflow-auto p-8">
                    <button 
                        onClick={onClose}
                        className="absolute top-8 left-8 w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md shadow-soft flex items-center justify-center text-slate-400 hover:text-red-500 transition-all z-20 group"
                    >
                        <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                    </button>

                    {record.fileURL ? (
                        <img 
                            src={record.fileURL} 
                            alt={record.title} 
                            className="max-w-full max-h-full object-contain rounded-2xl shadow-xl hover:scale-[1.02] transition-transform duration-500"
                        />
                    ) : (
                        <div className="text-center space-y-4">
                            <div className="w-24 h-24 bg-white rounded-[2rem] shadow-soft mx-auto flex items-center justify-center text-slate-200">
                                <FileText size={48} />
                            </div>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No Visual Preview Available</p>
                        </div>
                    )}
                </div>

                {/* Info Sidebar */}
                <div className="w-full md:w-96 bg-white border-l border-slate-100 p-8 md:p-12 flex flex-col">
                    <div className="flex-1 space-y-10">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-3 py-1 rounded-full bg-medical-blue/10 text-medical-blue text-[10px] font-bold uppercase tracking-widest">{record.type}</span>
                                <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                                    <ShieldCheck size={12} /> Verified
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 leading-tight mb-4">{record.title}</h2>
                            <p className="text-slate-600 leading-relaxed">{record.description}</p>
                        </div>

                        <div className="space-y-6">
                            <InfoItem icon={<Calendar size={18} />} label="Date Registered" value={new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />
                            <InfoItem icon={<User size={18} />} label="Patient ID" value={record.patientId?.slice(-8) || 'P-992384'} />
                            <InfoItem icon={<Tag size={18} />} label="Categories" value={record.tags?.join(', ') || 'General'} />
                        </div>

                        <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
                            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <Activity size={16} className="text-medical-teal" /> Health Insights
                            </h4>
                            <p className="text-xs text-slate-500 leading-relaxed">This record contributes to your cardiovascular health history. No immediate action required.</p>
                        </div>
                    </div>

                    <div className="mt-auto pt-10">
                        <button className="btn-primary w-full py-4 flex items-center justify-center gap-3">
                            <Download size={20} /> Download Record
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 mt-0.5">
            {icon}
        </div>
        <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
            <p className="text-sm font-bold text-slate-900">{value}</p>
        </div>
    </div>
);

export default RecordViewer;
