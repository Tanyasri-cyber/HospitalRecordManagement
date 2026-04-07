import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Share2, Plus, Clock, Shield, Trash2, ExternalLink, Copy, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const PatientSharing = () => {
    const [sharingLinks, setSharingLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showGrantModal, setShowGrantModal] = useState(false);

    const fetchLinks = async () => {
        try {
            const res = await axios.get('/api/access');
            setSharingLinks(res.data.data);
        } catch (err) {
            console.error('Error fetching links:', err);
            toast.error('Failed to load sharing links');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLinks();
    }, []);

    const handleRevoke = async (token) => {
        if (!window.confirm('Are you sure you want to revoke this access?')) return;
        try {
            await axios.delete(`/api/access/revoke/${token}`);
            toast.success('Access revoked successfully!');
            fetchLinks();
        } catch (err) {
            toast.error('Failed to revoke access');
        }
    };

    const copyToClipboard = (token) => {
        const link = `${window.location.host}/records/shared/${token}`;
        navigator.clipboard.writeText(link);
        toast.success('Link copied to clipboard!');
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-1">Access Control</h2>
                    <p className="text-slate-500 font-medium font-heading tracking-tight uppercase">Manage who can view your medical records and for how long.</p>
                </div>
                <button 
                    onClick={() => setShowGrantModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Grant Access
                </button>
            </div>

            {/* Privacy Shield Info */}
            <div className="bg-gradient-to-br from-medical-blue to-blue-700 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                            <Shield size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight">Enterprise-Grade Security</h3>
                        <p className="text-blue-100 font-medium">
                            All sharing links are time-limited. Your data is encrypted at rest and in transit. Access can be revoked at any time.
                        </p>
                    </div>
                </div>
            </div>

            {/* Sharing List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 ml-2 uppercase tracking-tight">Active Sharing Sessions</h3>
                {loading ? (
                   <div className="p-20 text-center bg-slate-50 rounded-[3rem] animate-pulse">
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Synchronizing Access Tokens...</p>
                   </div>
                ) : sharingLinks.length > 0 ? (
                    <div className="grid gap-4">
                        {sharingLinks.map((link) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={link._id}
                                className="bg-white p-6 rounded-3xl shadow-soft border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-medical-blue/20 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                                        <Share2 size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 font-mono tracking-tight">{link.secureToken.substring(0, 15)}...</p>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Access Token</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="text-center">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Expires On</p>
                                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                            <Clock size={14} className="text-slate-400" />
                                            {new Date(link.expiryTime).toLocaleDateString()} at {new Date(link.expiryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button 
                                            onClick={() => copyToClipboard(link.secureToken)}
                                            className="p-3 rounded-xl bg-slate-50 text-slate-500 hover:bg-medical-blue hover:text-white transition-all shadow-sm"
                                            title="Copy Link"
                                        >
                                            <Copy size={18} />
                                        </button>
                                        <button 
                                            onClick={() => handleRevoke(link.secureToken)}
                                            className="p-3 rounded-xl bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
                                            title="Revoke Access"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="p-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                        <AlertCircle className="mx-auto text-slate-300 mb-4" size={40} />
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No active sharing links. Create one to share records.</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {showGrantModal && (
                    <GrantModal 
                        onClose={() => setShowGrantModal(false)}
                        onSuccess={fetchLinks}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

const GrantModal = ({ onClose, onSuccess }) => {
    const [duration, setDuration] = useState(24);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/access/generate', { durationHours: duration });
            toast.success('Access token generated!');
            onSuccess();
            onClose();
        } catch (err) {
            toast.error('Failed to generate token');
        } finally {
            setLoading(false);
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
                className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl relative"
            >
                <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors">
                    <Plus size={24} className="rotate-45" />
                </button>
                <div className="w-16 h-16 bg-medical-blue/10 text-medical-blue rounded-2xl flex items-center justify-center mb-6">
                    <Shield size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-tight">Grant Access</h3>
                <p className="text-slate-500 mb-8 font-medium">Choose how long this sharing link should remain active.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <div className="grid grid-cols-2 gap-4">
                            {[1, 24, 48, 168].map((h) => (
                                <button 
                                    key={h}
                                    type="button"
                                    onClick={() => setDuration(h)}
                                    className={`p-4 rounded-2xl border-2 font-bold transition-all ${duration === h ? 'border-medical-blue bg-medical-blue/5 text-medical-blue' : 'border-slate-100 text-slate-400 bg-white'}`}
                                >
                                    {h < 24 ? `${h} Hour` : h === 168 ? '1 Week' : `${h/24} Day${h > 24 ? 's' : ''}`}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? 'Generating...' : 'Generate Secure Token'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default PatientSharing;
