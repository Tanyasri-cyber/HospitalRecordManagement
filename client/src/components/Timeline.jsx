import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, Tag, ExternalLink, Download, FileImage, FileBox } from 'lucide-react';
import { format } from 'date-fns';

const Timeline = ({ records }) => {
    if (!records || records.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                <FileText className="text-slate-300 mb-4" size={48} />
                <p className="text-slate-500 font-medium font-display">No medical records found yet.</p>
                <button className="text-medical-blue text-sm font-bold mt-2 hover:underline">Upload your first record</button>
            </div>
        );
    }

    return (
        <div className="relative timeline-line ml-4 md:ml-8 pl-8 space-y-12 pb-10">
            {records.map((record, index) => (
                <TimelineItem key={record._id || index} record={record} index={index} />
            ))}
        </div>
    );
};

const TimelineItem = ({ record, index }) => {
    const isImage = record.type === 'image';
    const isPrescription = record.type === 'prescription';
    
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
        >
            {/* Timeline Dot */}
            <div className="absolute -left-[45px] top-6 w-8 h-8 rounded-full bg-white border-4 border-medical-blue shadow-lg shadow-blue-500/10 flex items-center justify-center z-10 transition-transform duration-300 hover:scale-110">
                {isImage ? <FileImage size={14} className="text-medical-blue" /> : <FileText size={14} className="text-medical-blue" />}
            </div>

            <div className="glass rounded-3xl p-6 md:p-8 card-hover grid md:grid-cols-[1fr_250px] gap-8 items-start">
                <div className="space-y-4">
                    <div className="flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wider text-slate-400">
                            <Calendar size={14} />
                            {new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                        
                        <div className="flex gap-2">
                            {record.tags?.map(tag => (
                                <span key={tag} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-tight flex items-center gap-1">
                                    <Tag size={10} /> {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 group flex items-center gap-2">
                        {record.title}
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ExternalLink size={18} className="text-slate-300 hover:text-medical-blue" />
                        </button>
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed max-w-2xl line-clamp-2">
                        {record.description}
                    </p>

                    <div className="flex items-center gap-4 pt-2">
                        <button className="btn-secondary py-2 px-4 flex items-center gap-2 text-sm">
                            <Download size={16} /> Download
                        </button>
                    </div>
                </div>

                <div className="hidden md:block">
                    {record.fileURL ? (
                        <div className="relative group overflow-hidden rounded-2xl h-40 bg-slate-50 border border-slate-100">
                            <img 
                                src={record.fileURL} 
                                alt={record.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                <span className="text-white text-xs font-bold uppercase tracking-widest">Preview</span>
                            </div>
                        </div>
                    ) : (
                        <div className="h-40 bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-300 space-y-2">
                            <FileBox size={32} />
                            <span className="text-[10px] font-bold uppercase">No Preview</span>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Timeline;
