import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Phone, Lock, User as UserIcon, Type, Home, ArrowRight } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        password: '',
        role: 'worker',
        skills: '',
        city: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = {
                ...formData,
                skills: formData.skills ? formData.skills.split(',').map(s => s.trim()) : [],
                address: { city: formData.city }
            };
            await register(data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-gray-50 py-12 px-4">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Create account</h2>
                    <p className="mt-2 text-gray-600">Join KaamSetu and start finding opportunities</p>
                </div>
                
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
                        {error}
                    </div>
                )}
                
                <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                    <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => setFormData({...formData, role: 'worker'})}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${formData.role === 'worker' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
                        >
                            I am a Worker
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormData({...formData, role: 'employer'})}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${formData.role === 'employer' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
                        >
                            I am an Employer
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <UserIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Full Name"
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                name="phone"
                                type="text"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Phone Number"
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Password (min 6 chars)"
                            />
                        </div>
                        <div className="relative">
                            <Home className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                name="city"
                                type="text"
                                required
                                value={formData.city}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="City"
                            />
                        </div>
                        {formData.role === 'worker' && (
                            <div className="relative">
                                <Type className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    name="skills"
                                    type="text"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                                    placeholder="Skills (comma separated: Farm, Cook, etc.)"
                                />
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-50"
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-primary hover:text-emerald-700">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
