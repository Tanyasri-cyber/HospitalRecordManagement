import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Layout, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loggedUser = await login(email, password);
        if (loggedUser) {
            navigate(loggedUser.role === 'patient' ? '/patient' : '/doctor');
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Form Section */}
            <div className="flex items-center justify-center p-8 bg-white">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full"
                >
                    <div className="flex items-center gap-2 mb-12">
                        <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center text-white">
                            <LogIn size={24} />
                        </div>
                        <span className="text-xl font-bold text-slate-800">HealthVault</span>
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
                    <p className="text-slate-600 mb-8">Access your digital health records securely.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field pl-12" 
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field pl-12" 
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 mt-4">
                            Login <ArrowRight size={20} />
                        </button>
                    </form>

                    <p className="text-center text-slate-600 mt-8">
                        Don't have an account? <Link to="/register" className="text-medical-blue font-semibold hover:underline">Create Account</Link>
                    </p>
                </motion.div>
            </div>

            {/* Visual Section */}
            <div className="hidden lg:flex bg-slate-50 items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-medical-blue/10 to-medical-teal/10 -z-10" />
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="glass p-8 rounded-3xl max-w-lg shadow-2xl relative"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                        alt="Security" 
                        className="rounded-2xl w-full h-[400px] object-cover mb-6"
                    />
                    <div className="p-4">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Secure Cloud Access</h2>
                        <p className="text-slate-600">Your data is encrypted with enterprise-grade standards. Fully GDPR and HIPAA compliant storage.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
