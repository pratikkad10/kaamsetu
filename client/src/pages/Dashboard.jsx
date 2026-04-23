import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Plus, MapPin, Calendar, DollarSign, Briefcase, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPostModal, setShowPostModal] = useState(false);
    const [newJob, setNewJob] = useState({
        title: '',
        description: '',
        category: 'farm',
        payment: '',
        date: '',
        city: ''
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            if (user.role === 'employer') {
                const res = await api.get('/jobs');
                // Filter jobs posted by this employer for MVP
                setJobs(res.data.data.filter(j => j.employerId._id === user._id));
                const bookingRes = await api.get('/bookings');
                setBookings(bookingRes.data.data);
            } else {
                const res = await api.get('/jobs');
                setJobs(res.data.data);
                const bookingRes = await api.get('/bookings');
                setBookings(bookingRes.data.data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await api.post('/jobs', {
                ...newJob,
                payment: Number(newJob.payment),
                location: { addressText: newJob.city }
            });
            setShowPostModal(false);
            fetchDashboardData();
        } catch (err) {
            alert('Failed to post job');
        }
    };

    const handleBookJob = async (jobId) => {
        try {
            await api.post('/bookings', { jobId });
            alert('Booking request sent!');
            fetchDashboardData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to book job');
        }
    };

    const updateBooking = async (id, status) => {
        try {
            await api.patch(`/bookings/${id}`, { status });
            fetchDashboardData();
        } catch (err) {
            alert('Failed to update booking');
        }
    };

    if (loading) return <div className="p-8 text-center">Loading Dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
                    <p className="text-gray-500">{user.role === 'employer' ? 'Manage your job postings' : 'Find your next gig'}</p>
                </div>
                {user.role === 'employer' && (
                    <button 
                        onClick={() => setShowPostModal(true)}
                        className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20"
                    >
                        <Plus className="h-5 w-5" /> Post a Job
                    </button>
                )}
            </header>

            {/* Dashboard Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <Briefcase className="h-5 w-5 text-primary" />
                            {user.role === 'employer' ? 'My Job Postings' : 'Available Opportunities'}
                        </h2>
                        {user.role === 'worker' && (
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <div className="relative">
                                    <input 
                                        className="pl-8 pr-4 py-1.5 text-sm border rounded-lg w-full"
                                        placeholder="Search city..."
                                        onChange={(e) => {
                                            const city = e.target.value;
                                            if (city.length > 2) {
                                                api.get(`/jobs?category=all`).then(res => {
                                                    setJobs(res.data.data.filter(j => 
                                                        j.location?.addressText?.toLowerCase().includes(city.toLowerCase())
                                                    ));
                                                });
                                            }
                                        }}
                                    />
                                    <MapPin className="absolute left-2.5 top-2 h-4 w-4 text-gray-400" />
                                </div>
                                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg overflow-x-auto">
                                    {['all', 'farm', 'maid', 'cook'].map(cat => (
                                        <button 
                                            key={cat}
                                            onClick={() => {
                                                const params = cat === 'all' ? '' : `?category=${cat}`;
                                                api.get(`/jobs${params}`).then(res => setJobs(res.data.data));
                                            }}
                                            className="px-3 py-1 text-xs font-semibold rounded-md capitalize whitespace-nowrap hover:bg-white hover:shadow-sm transition-all"
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {jobs.length > 0 ? jobs.map(job => (
                            <div key={job._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 uppercase font-semibold tracking-wider">
                                            <span className="bg-emerald-50 text-primary px-2 py-0.5 rounded">{job.category}</span>
                                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location?.addressText || 'Remote'}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-primary flex items-center justify-end">
                                            <DollarSign className="h-5 w-5" /> {job.payment}
                                        </div>
                                        <span className={`text-xs font-bold uppercase ${job.status === 'open' ? 'text-green-500' : 'text-amber-500'}`}>
                                            {job.status}
                                        </span>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{job.description}</p>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                        <Calendar className="h-3 w-3" /> {new Date(job.date).toLocaleDateString()}
                                    </span>
                                    {user.role === 'worker' && job.status === 'open' && (
                                        <button 
                                            onClick={() => handleBookJob(job._id)}
                                            className="px-4 py-1.5 bg-sky-500 text-white rounded-lg text-sm font-semibold hover:bg-sky-600 transition-colors"
                                        >
                                            Book Now
                                        </button>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-500">
                                No jobs found.
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar / Bookings */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-secondary" />
                        Active Bookings
                    </h2>
                    <div className="space-y-4">
                        {bookings.length > 0 ? bookings.map(booking => (
                            <div key={booking._id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="font-bold text-gray-900 truncate pr-2">{booking.jobId?.title || 'Job Deleted'}</h4>
                                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                        booking.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                                        booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                        {booking.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                    <UserIcon className="h-4 w-4" /> 
                                    {user.role === 'employer' ? (booking.workerId?.name || 'Worker') : (booking.employerId?.name || 'Employer')}
                                </div>
                                {user.role === 'employer' && booking.status === 'pending' && (
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => updateBooking(booking._id, 'accepted')}
                                            className="flex-1 bg-emerald-500 text-white py-1.5 rounded-lg text-xs font-bold hover:bg-emerald-600 flex items-center justify-center gap-1"
                                        >
                                            <CheckCircle className="h-3 w-3" /> Accept
                                        </button>
                                        <button 
                                            onClick={() => updateBooking(booking._id, 'rejected')}
                                            className="flex-1 bg-red-50 text-red-500 py-1.5 rounded-lg text-xs font-bold hover:bg-red-100 flex items-center justify-center gap-1"
                                        >
                                            <XCircle className="h-3 w-3" /> Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        )) : (
                            <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-6 text-center text-gray-400 text-sm">
                                No active bookings.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Post Job Modal */}
            {showPostModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl">
                        <h2 className="text-2xl font-bold mb-6">Post New Job</h2>
                        <form onSubmit={handlePostJob} className="space-y-4">
                            <input 
                                required className="w-full p-3 border rounded-xl" 
                                placeholder="Job Title"
                                value={newJob.title}
                                onChange={e => setNewJob({...newJob, title: e.target.value})}
                            />
                            <textarea 
                                required className="w-full p-3 border rounded-xl" 
                                placeholder="Description" rows="3"
                                value={newJob.description}
                                onChange={e => setNewJob({...newJob, description: e.target.value})}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <select 
                                    className="p-3 border rounded-xl"
                                    value={newJob.category}
                                    onChange={e => setNewJob({...newJob, category: e.target.value})}
                                >
                                    <option value="farm">Farm Work</option>
                                    <option value="maid">Maid</option>
                                    <option value="cook">Cook</option>
                                    <option value="cleaner">Cleaner</option>
                                </select>
                                <input 
                                    required type="number" className="p-3 border rounded-xl" 
                                    placeholder="Payment (₹)"
                                    value={newJob.payment}
                                    onChange={e => setNewJob({...newJob, payment: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input 
                                    required type="date" className="p-3 border rounded-xl"
                                    value={newJob.date}
                                    onChange={e => setNewJob({...newJob, date: e.target.value})}
                                />
                                <input 
                                    required className="p-3 border rounded-xl" 
                                    placeholder="City/Location"
                                    value={newJob.city}
                                    onChange={e => setNewJob({...newJob, city: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowPostModal(false)} className="flex-1 py-3 text-gray-500 font-bold">Cancel</button>
                                <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors">Post Job</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function UserIcon({className}) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    )
}
