import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Share2, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="min-h-screen bg-[#fcfdfe]">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-medical-blue to-medical-teal rounded-xl flex items-center justify-center text-white">
                        <Activity size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-800">HealthVault</span>
                </div>
                <div className="flex items-center gap-6">
                    <Link to="/login" className="text-slate-600 font-medium hover:text-medical-blue transition-colors">Login</Link>
                    <Link to="/register" className="btn-primary">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-medical-blue rounded-full text-sm font-semibold mb-6 uppercase tracking-wider">
                        <Shield size={14} /> Secure & Encrypted
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-900 mb-8">
                        Your Health, <br />
                        <span className="bg-gradient-to-r from-medical-blue to-medical-teal bg-clip-text text-transparent">Centrally Managed.</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                        The ultimate digital vault for your medical records. Secure, shareable, and always at your fingertips.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/register" className="btn-primary flex items-center justify-center gap-2 text-lg py-4">
                            Create Free Account <ChevronRight size={20} />
                        </Link>
                        <button className="btn-secondary flex items-center justify-center gap-2 text-lg py-4">
                            View Features
                        </button>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="glass rounded-[2rem] p-4 shadow-2xl relative z-10">
                        <img 
                            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                            alt="Health Dashboard" 
                            className="rounded-2xl shadow-inner w-full h-[400px] object-cover"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-medical-teal/10 rounded-full blur-3xl -z-10" />
                    <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-medical-blue/10 rounded-full blur-3xl -z-10" />
                </motion.div>
            </section>

            {/* Features Card */}
            <section className="bg-slate-50 py-24">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Why Choose HealthVault?</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Designed for patients and doctors who value security and simplicity.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard 
                            icon={<Shield className="text-medical-teal" />}
                            title="Zero-Knowledge Vault"
                            description="Your records are encrypted and only accessible by you and authorized doctors."
                        />
                        <FeatureCard 
                            icon={<Clock className="text-medical-blue" />}
                            title="Chronological Timeline"
                            description="Visualize your medical journey with a beautiful, interactive vertical timeline."
                        />
                        <FeatureCard 
                            icon={<Share2 className="text-medical-teal" />}
                            title="Smart Sharing"
                            description="Generate secure, time-limited access links for your healthcare providers."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl shadow-soft border border-slate-100 card-hover">
        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
);

export default Landing;
