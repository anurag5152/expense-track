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
                navigate('/dashboard'); 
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
        <div className="min-h-screen flex">
            <div className="hidden lg:flex lg:w-1/2 bg-blue-600 p-16 flex-col justify-center text-white">
                <div className="max-w-lg">
                    <div className="mb-8">
                        <PieChart className="w-20 h-20 mb-6" strokeWidth={1.5} />
                    </div>
                    <h1 className="text-5xl font-bold mb-6 leading-tight">
                        Project Expense Tracker
                    </h1>
                    <p className="text-xl text-blue-100 mb-12 leading-relaxed">
                        Get a clear and detailed view of your project finances. Track every expense, visualize spending, and stay on budget.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-6 h-6 text-blue-200 flex-shrink-0" />
                            <span className="text-lg text-blue-50">Track all project-related expenses.</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-6 h-6 text-blue-200 flex-shrink-0" />
                            <span className="text-lg text-blue-50">Visualize spending with interactive charts.</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-6 h-6 text-blue-200 flex-shrink-0" />
                            <span className="text-lg text-blue-50">Manage multiple projects and budgets.</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
                <div className="w-full max-w-md">
                    <div className="mb-10">
                        <h2 className="text-4xl font-bold text-gray-900 mb-3">Log In</h2>
                        <p className="text-gray-600 text-lg">Welcome back! Please enter your details.</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-12 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="text-red-600 text-sm text-center -my-2">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleSubmit}
                            className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold text-base hover:bg-blue-700 transition duration-200"
                        >
                            Log In
                        </button>
                    </div>

                    <p className="mt-8 text-center text-gray-600">
                        Don't have an account?{' '}
                        <span onClick={() => navigate("/signup")} className="text-blue-600 font-semibold hover:underline cursor-pointer">
                            Sign Up
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
}
