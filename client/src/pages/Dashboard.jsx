import { useEffect, useState } from 'react';
import { fetchStats, fetchLeads } from '../api';
import StatCard from '../components/StatCard';
import { Users, UserCheck, PhoneCall, PlusCircle, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, contacted: 0, converted: 0, new: 0 });
    const [recentLeads, setRecentLeads] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getDashboardData = async () => {
            try {
                const [statsRes, leadsRes] = await Promise.all([fetchStats(), fetchLeads()]);
                setStats(statsRes.data);
                setRecentLeads(leadsRes.data.slice(0, 5));
            } catch (err) {
                console.error('Error fetching dashboard data', err);
            } finally {
                setLoading(false);
            }
        };
        getDashboardData();
    }, []);

    // Mock chart data based on stats
    const chartData = [
        { name: 'New', value: stats.new },
        { name: 'Contacted', value: stats.contacted },
        { name: 'Converted', value: stats.converted },
    ];

    if (loading) return <div className="p-8 text-white">Loading dashboard...</div>;

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-400 mt-1">Welcome back! Here's what's happening with your leads.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Leads" 
                    value={stats.total} 
                    icon={Users} 
                    color="bg-primary-600 shadow-primary-600/20" 
                />
                <StatCard 
                    title="New Leads" 
                    value={stats.new} 
                    icon={PlusCircle} 
                    color="bg-blue-600 shadow-blue-600/20" 
                />
                <StatCard 
                    title="Contacted" 
                    value={stats.contacted} 
                    icon={PhoneCall} 
                    color="bg-amber-600 shadow-amber-600/20" 
                />
                <StatCard 
                    title="Converted" 
                    value={stats.converted} 
                    icon={UserCheck} 
                    color="bg-emerald-600 shadow-emerald-600/20" 
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                    <div className="flex items-center gap-2 mb-6">
                        <TrendingUp className="text-primary-400" />
                        <h2 className="text-xl font-bold text-white">Lead Performance</h2>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Leads Section */}
                <div className="glass-card p-6 rounded-2xl overflow-hidden">
                    <h2 className="text-xl font-bold text-white mb-6">Recent Leads</h2>
                    <div className="space-y-4">
                        {recentLeads.map((lead) => (
                            <div key={lead._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-700">
                                <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center text-primary-400 font-bold">
                                    {lead.name[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white truncate">{lead.name}</p>
                                    <p className="text-xs text-slate-400 truncate">{lead.email}</p>
                                </div>
                                <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider ${
                                    lead.status === 'converted' ? 'bg-emerald-500/10 text-emerald-400' :
                                    lead.status === 'contacted' ? 'bg-amber-500/10 text-amber-400' :
                                    'bg-blue-500/10 text-blue-400'
                                }`}>
                                    {lead.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
