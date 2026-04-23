import { Link } from 'react-router-dom';
import { Briefcase, Users, MapPin, Star, CheckCircle2 } from 'lucide-react';

export default function Home() {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative pt-20 pb-24 overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 text-white">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-primary rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[60%] bg-secondary rounded-full blur-[120px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-5 border border-emerald-500/30">
                            Connecting India's workforce
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">
                            Find the <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Perfect Match</span> for Your Needs
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                            KaamSetu bridges the gap between skilled workers and employers. 
                            From farm labor to household help, find reliable workers near you.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-emerald-600 transition-all hover:scale-105 shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2">
                                Get Started <CheckCircle2 className="h-5 w-5" />
                            </Link>
                            <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
                                Login to Account
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Stats */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                            <Users className="h-8 w-8" />
                        </div>
                        <h3 className="text-4xl font-bold text-gray-900 mb-2">10k+</h3>
                        <p className="text-gray-600 font-medium">Verified Workers</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-secondary mx-auto mb-6">
                            <Briefcase className="h-8 w-8" />
                        </div>
                        <h3 className="text-4xl font-bold text-gray-900 mb-2">5k+</h3>
                        <p className="text-gray-600 font-medium">Jobs Completed</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-accent mx-auto mb-6">
                            <Star className="h-8 w-8" />
                        </div>
                        <h3 className="text-4xl font-bold text-gray-900 mb-2">4.8/5</h3>
                        <p className="text-gray-600 font-medium">Average Rating</p>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">How KaamSetu Works</h2>
                    <p className="text-gray-600">Simplicity for everyone, from farmers to households.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {[
                        { title: 'Post a Job', desc: 'Employers list their requirements and location.', icon: Briefcase, color: 'bg-emerald-500' },
                        { title: 'Matching', desc: 'Our system finds nearby workers with the right skills.', icon: MapPin, color: 'bg-sky-500' },
                        { title: 'Booking', desc: 'Workers accept the request and confirm availability.', icon: CheckCircle2, color: 'bg-amber-500' },
                        { title: 'Rating', desc: 'Complete the work and share your feedback.', icon: Star, color: 'bg-purple-500' },
                    ].map((step, idx) => (
                        <div key={idx} className="relative group">
                            <div className={`w-12 h-12 ${step.color} text-white rounded-full flex items-center justify-center mb-6 shadow-lg z-10 relative group-hover:scale-110 transition-transform`}>
                                <step.icon className="h-6 w-6" />
                            </div>
                            {idx < 3 && <div className="hidden md:block absolute top-6 left-12 w-full h-[2px] bg-gray-200 -z-0"></div>}
                            <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                            <p className="text-gray-600">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
