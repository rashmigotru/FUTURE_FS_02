import { useState } from 'react';
import { createLead } from '../api';
import { useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Phone, Globe, FileText, Loader2, CheckCircle } from 'lucide-react';

const AddLead = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        source: '',
        status: 'new',
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createLead(formData);
            setSuccess(true);
            setTimeout(() => navigate('/leads'), 1500);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white tracking-tight">Add New Lead</h1>
                <p className="text-slate-400 mt-1">Fill in the details to create a new prospective client entry.</p>
            </div>

            <div className="glass-card p-8 rounded-2xl shadow-xl">
                {success ? (
                    <div className="py-12 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Lead Created Successfully!</h2>
                        <p className="text-slate-400 mt-2">Redirecting you to the leads list...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full bg-slate-800/50 border border-slate-700 text-white pl-11 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                        placeholder="John Doe"
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                                    <input 
                                        type="email" 
                                        required
                                        className="w-full bg-slate-800/50 border border-slate-700 text-white pl-11 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                        placeholder="john@example.com"
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                                    <input 
                                        type="tel" 
                                        required
                                        className="w-full bg-slate-800/50 border border-slate-700 text-white pl-11 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                        placeholder="+1 234 567 890"
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Lead Source</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                                    <select 
                                        className="w-full bg-slate-800/50 border border-slate-700 text-white pl-11 pr-4 py-2.5 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none appearance-none"
                                        onChange={(e) => setFormData({...formData, source: e.target.value})}
                                        required
                                    >
                                        <option value="">Select Source</option>
                                        <option value="Website">Website</option>
                                        <option value="Referral">Referral</option>
                                        <option value="Social Media">Social Media</option>
                                        <option value="Email Campaign">Email Campaign</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Notes / Follow-up Information</label>
                            <div className="relative">
                                <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                                <textarea 
                                    className="w-full bg-slate-800/50 border border-slate-700 text-white pl-11 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none min-h-[120px]"
                                    placeholder="Add any additional details or follow-up notes here..."
                                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-4">
                            <button 
                                type="button"
                                onClick={() => navigate('/leads')}
                                className="px-6 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all font-semibold"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                disabled={loading}
                                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-primary-600/20 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-70"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
                                Create Lead
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AddLead;
