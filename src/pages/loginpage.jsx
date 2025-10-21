import { Mail, Lock, Eye, EyeOff, PieChart, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from "react-router";

export default function LoginPage() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 

        try {
            const response = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Login successful:", data);
                // Replace with your navigation: navigate('/dashboard'); 
            } else {
                const errorData = await response.json();
                console.error("Login failed:", errorData);
                setError(errorData.message);
            }

        } catch (error) {
            console.error("An error occurred:", error);
            setError('An error occurred. Please try again.');
        }
    };

    const handleChange = (e) => {
        setError('');
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-7xl bg-slate-800/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden">
                <div className="flex flex-col lg:flex-row min-h-[600px]">
                    {/* Left Section - Info */}
                    <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                        <div className="max-w-lg mx-auto lg:mx-0">
                            <div className="mb-8 animate-fade-in">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl mb-6 shadow-lg shadow-emerald-500/20">
                                    <PieChart className="w-8 h-8 text-slate-900" strokeWidth={2} />
                                </div>
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 animate-fade-in-up">
                                Project Expense Tracker
                            </h1>
                            
                            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed animate-fade-in-up-delay">
                                Get a clear and detailed view of your project finances. Track every expense, visualize spending, and stay on budget.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Track all project-related expenses.",
                                    "Visualize spending with interactive charts.",
                                    "Manage multiple projects and budgets."
                                ].map((feature, index) => (
                                    <div 
                                        key={index}
                                        className="flex items-center space-x-3 group animate-fade-in-up"
                                        style={{ animationDelay: `${(index + 2) * 100}ms` }}
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300">
                                            <CheckCircle className="w-4 h-4 text-emerald-400" />
                                        </div>
                                        <span className="text-slate-300 group-hover:text-white transition-colors duration-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Form */}
                    <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex items-center justify-center bg-gradient-to-br from-slate-800/50 to-slate-900/50">
                        <div className="w-full max-w-md">
                            <div className="mb-10 animate-fade-in">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Log In</h2>
                                <p className="text-slate-400 text-lg">Welcome back! Please enter your details.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                                        Email
                                    </label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-emerald-400 transition-colors duration-300" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all duration-300 text-white placeholder-slate-500 hover:border-slate-600"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                                    <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                                        Password
                                    </label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-emerald-400 transition-colors duration-300" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-12 py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all duration-300 text-white placeholder-slate-500 hover:border-slate-600"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-emerald-400 transition-colors duration-300"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                {error && (
                                    <div className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 rounded-lg py-2 px-4 animate-fade-in">
                                        {error}
                                    </div>
                                )}

                                <button
                                    onClick={handleSubmit}
                                    className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3.5 rounded-xl font-semibold text-base hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] animate-fade-in-up"
                                    style={{ animationDelay: '300ms' }}
                                >
                                    Log In
                                </button>
                            </div>

                            <p className="mt-8 text-center text-slate-400 animate-fade-in" style={{ animationDelay: '400ms' }}>
                                Don't have an account?{' '}
                                <span onClick={() => navigate("/signup")} className="text-emerald-400 font-semibold hover:text-emerald-300 cursor-pointer transition-colors duration-300">
                                    Sign Up
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-in {
                    animation: fadeIn 0.6s ease-out forwards;
                }

                .animate-fade-in-up {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                }

                .animate-fade-in-up-delay {
                    animation: fadeInUp 0.6s ease-out 0.1s forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    );
}