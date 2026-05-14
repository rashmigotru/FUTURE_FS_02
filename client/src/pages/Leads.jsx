import { useEffect, useState } from 'react';
import { fetchLeads, updateLead, deleteLead } from '../api';
import { Search, Filter, MoreVertical, Edit2, Trash2, Mail, Phone, Calendar } from 'lucide-react';

const Leads = () => {
    const [leads, setLeads] = useState([]);
    const [filteredLeads, setFilteredLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        getLeads();
    }, []);

    const getLeads = async () => {
        try {
            const { data } = await fetchLeads();
            setLeads(data);
            setFilteredLeads(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let result = leads;
        if (searchTerm) {
            result = result.filter(lead => 
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.phone.includes(searchTerm)
            );
        }
        if (statusFilter !== 'all') {
            result = result.filter(lead => lead.status === statusFilter);
        }
        setFilteredLeads(result);
    }, [searchTerm, statusFilter, leads]);

    const handleStatusUpdate = async (id, status) => {
        try {
            await updateLead(id, { status });
            getLeads();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this lead?')) {
            try {
                await deleteLead(id);
                getLeads();
            } catch (err) {
                console.error(err);
            }
        }
    };

    if (loading) return <div className="p-8 text-white">Loading leads...</div>;

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Leads Management</h1>
                    <p className="text-slate-400 mt-1">Manage and track all your prospective clients.</p>
                </div>
                
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-500" />
                        <input 
                            type="text" 
                            placeholder="Search leads..."
                            className="bg-slate-800 border border-slate-700 text-white pl-11 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 transition-all outline-none w-64"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-2.5 w-5 h-5 text-slate-500" />
                        <select 
                            className="bg-slate-800 border border-slate-700 text-white pl-11 pr-4 py-2 rounded-xl focus:ring-2 focus:ring-primary-500 transition-all outline-none appearance-none cursor-pointer min-w-[140px]"
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-800/50 border-b border-slate-700">
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Info</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Source</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Created At</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredLeads.length > 0 ? (
                                filteredLeads.map((lead) => (
                                    <tr key={lead._id} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center text-primary-400 font-bold">
                                                    {lead.name[0]}
                                                </div>
                                                <span className="font-semibold text-white">{lead.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                                                    {lead.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                                                    {lead.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-slate-300">{lead.source}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select 
                                                value={lead.status}
                                                onChange={(e) => handleStatusUpdate(lead._id, e.target.value)}
                                                className={`text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider border-none outline-none cursor-pointer transition-all ${
                                                    lead.status === 'converted' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    lead.status === 'contacted' ? 'bg-amber-500/10 text-amber-400' :
                                                    'bg-blue-500/10 text-blue-400'
                                                }`}
                                            >
                                                <option value="new" className="bg-slate-900 text-white">New</option>
                                                <option value="contacted" className="bg-slate-900 text-white">Contacted</option>
                                                <option value="converted" className="bg-slate-900 text-white">Converted</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-400">
                                                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                                                {new Date(lead.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => handleDelete(lead._id)}
                                                    className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        No leads found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Leads;
