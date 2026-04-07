import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Share2, Filter, Search, Calendar, ChevronRight, Activity, ShieldCheck, FileText } from 'lucide-react';
import Timeline from '../components/Timeline';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const PatientOverview = () => {
    const [records, setRecords] = useState([]);
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showUploadModal, setShowUploadModal] = useState(false);

    const fetchData = async () => {
        try {
            const [recordsRes, linksRes] = await Promise.all([
                axios.get('/api/records'),
                axios.get('/api/access')
            ]);
            setRecords(recordsRes.data.data);
            setLinks(linksRes.data.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const activeSharingCount = links.filter(l => new Date(l.expiryTime) > new Date()).length;

    return (
        <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-1 font-heading tracking-tight uppercase">Medical Health Timeline</h2>
                    <p className="text-slate-500 font-medium">Your complete health journey, securely encrypted and available 24/7.</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                    <button 
                        onClick={() => window.location.href = '/patient/sharing'}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <Share2 size={18} /> Manage Access
                    </button>
                    <button 
                        onClick={() => setShowUploadModal(true)}
                        className="btn-primary flex items-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                        <Plus size={18} /> Add New Record
                    </button>
                </div>
            </div>

            {/* Quick Stats/Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard 
                    label="Medical Records" 
                    value={records.length} 
                    icon={<FileText size={20} />} 
                    color="blue" 
                />
                <StatCard 
                    label="Health Score" 
                    value="92%" 
                    icon={<Activity size={20} />} 
                    color="teal" 
                />
                <StatCard 
                    label="Verified Providers" 
                    value={links.length} 
                    icon={<ShieldCheck size={20} />} 
                    color="orange" 
                />
                <StatCard 
                    label="Active Sharing" 
                    value={`${activeSharingCount} Session${activeSharingCount !== 1 ? 's' : ''}`} 
                    icon={<Share2 size={20} />} 
                    color="purple" 
                />
            </div>

            {/* Timeline Wrapper */}
            <div className="max-w-5xl">
                {loading ? (
                    <div className="p-20 text-center bg-slate-50 rounded-[3rem] animate-pulse">
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Reconstructing Medical Timeline...</p>
                    </div>
                ) : (
                    <Timeline records={records} />
                )}
            </div>

            <AnimatePresence>
                {showUploadModal && (
                    <UploadModal 
                        onClose={() => setShowUploadModal(false)} 
                        onUploadSuccess={fetchData} 
                    />
                )}
            </AnimatePresence>
        </>
    );
};

const StatCard = ({ label, value, icon, color }) => {
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        teal: 'bg-teal-50 text-teal-600',
        orange: 'bg-orange-50 text-orange-600',
        purple: 'bg-purple-50 text-purple-600',
    };
    
    return (
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100 flex items-center justify-between group hover:border-medical-blue/20 transition-all cursor-pointer">
            <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                <p className="text-2xl font-bold text-slate-900">{value}</p>
            </div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClasses[color]} group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
        </div>
    );
};

const UploadModal = ({ onClose, onUploadSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: 'report',
        file: null
    });
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('type', formData.type);
        if (formData.file) {
            data.append('file', formData.file);
        }

        try {
            await axios.post('/api/records', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Medical record secured!');
            onUploadSuccess();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };
    
    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm"
        >
            <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl relative"
            >
                <button 
                    onClick={onClose}
                    className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors z-10"
                >
                    <Plus size={24} className="rotate-45" />
                </button>

                <div className="p-10">
                    <div className="mb-8">
                        <h3 className="text-2xl font-bold text-slate-900 uppercase tracking-tight font-heading">Secure Data Entry</h3>
                        <p className="text-slate-500 font-medium">Add a newline medical record to your encrypted timeline.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Record Title</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Cardiologist Consultation" 
                                    className="input-field py-4" 
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Classification</label>
                                <select 
                                    className="input-field py-4 bg-white"
                                    value={formData.type}
                                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                                >
                                    <option value="report">Clinical Report</option>
                                    <option value="prescription">Medical Prescription</option>
                                    <option value="image">Diagnostic Image</option>
                                    <option value="lab">Laboratory Result</option>
                                    <option value="other">Other Documentation</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Notes & Context</label>
                            <textarea 
                                placeholder="Describe the findings or reason for visit..." 
                                className="input-field min-h-[100px] py-4"
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                            />
                        </div>

                        <div 
                            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                            onDragLeave={() => setDragActive(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setDragActive(false);
                                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                    setFormData({...formData, file: e.dataTransfer.files[0]});
                                }
                            }}
                            className={`border-2 border-dashed rounded-3xl p-10 text-center transition-all cursor-pointer ${dragActive ? 'bg-medical-blue/5 border-medical-blue' : 'bg-slate-50 border-slate-200'}`}
                            onClick={() => document.getElementById('fileInput').click()}
                        >
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
                                <Plus size={24} className="text-medical-blue" />
                            </div>
                            <p className="font-bold text-slate-900 text-sm">
                                {formData.file ? formData.file.name : 'Click to select or drag & drop file'}
                            </p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">PDF, JPG, PNG (Max 10MB)</p>
                            <input id="fileInput" type="file" className="hidden" onChange={(e) => setFormData({...formData, file: e.target.files[0]})} />
                        </div>

                        <button 
                            type="submit" 
                            disabled={uploading}
                            className="btn-primary w-full py-5 text-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/20"
                        >
                            {uploading ? 'Securing Data...' : 'Confirm Upload'}
                        </button>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default PatientOverview;
