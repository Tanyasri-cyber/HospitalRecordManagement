import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ArrowRight, ShieldCheck } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'patient'
    });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const registeredUser = await register(formData);
        if (registeredUser) {
            navigate(registeredUser.role === 'patient' ? '/patient' : '/doctor');
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Form Section */}
            <div className="flex items-center justify-center p-8 bg-white order-2 lg:order-1">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full"
                >
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 bg-gradients-to-br from-medical-teal to-medical-blue rounded-xl flex items-center justify-center text-white">
                            <UserPlus size={24} />
                        </div>
                        <span className="text-xl font-bold text-slate-800">HealthVault</span>
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Account</h1>
                    <p className="text-slate-600 mb-8">Join the digital gesundheits journey today.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="text" 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="input-field pl-12" 
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="email" 
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="input-field pl-12" 
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="password" 
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    className="input-field pl-12" 
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">I am a...</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button 
                                    type="button"
                                    onClick={() => setFormData({...formData, role: 'patient'})}
                                    className={`px-4 py-3 rounded-xl border font-medium transition-all ${formData.role === 'patient' ? 'bg-medical-blue/10 border-medical-blue text-medical-blue' : 'bg-white border-slate-200 text-slate-600'}`}
                                >
                                    Patient
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => setFormData({...formData, role: 'doctor'})}
                                    className={`px-4 py-3 rounded-xl border font-medium transition-all ${formData.role === 'doctor' ? 'bg-medical-blue/10 border-medical-blue text-medical-blue' : 'bg-white border-slate-200 text-slate-600'}`}
                                >
                                    Doctor
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 mt-4">
                            Create Account <ArrowRight size={20} />
                        </button>
                    </form>

                    <p className="text-center text-slate-600 mt-6">
                        Already have an account? <Link to="/login" className="text-medical-blue font-semibold hover:underline">Login</Link>
                    </p>
                </motion.div>
            </div>

            {/* Visual Section */}
            <div className="hidden lg:flex bg-slate-50 items-center justify-center p-12 order-1 lg:order-2 bg-gradient-to-br from-medical-teal/5 to-medical-blue/10">
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md"
                >
                    <div className="glass p-8 rounded-3xl shadow-xl">
                        <div className="bg-white p-6 rounded-2xl mb-6 shadow-sm">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <ShieldCheck size={28} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Privacy First</h3>
                                    <p className="text-xs text-slate-500">End-to-End Encryption Enabled</p>
                                </div>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                HealthVault uses the most advanced security protocols to ensure your medical records remain private and secure at all times.
                            </p>
                        </div>
                        <img 
                            src="https://images.unsplash.com/photo-1576091160607-27812f7ef437?auto=format&fit=crop&q=80&w=600" 
                            alt="Health Secure" 
                            className="rounded-2xl w-full h-[250px] object-cover shadow-inner"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
