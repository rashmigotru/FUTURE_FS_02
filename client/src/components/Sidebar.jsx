import { NavLink } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Users, 
    UserPlus, 
    LogOut,
    Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Leads', path: '/leads', icon: Users },
        { name: 'Add Lead', path: '/add-lead', icon: UserPlus },
    ];

    return (
        <aside className="w-64 h-screen glass border-r border-slate-800 flex flex-col sticky top-0">
            <div className="p-6 flex items-center gap-3">
                <div className="bg-primary-600 p-2 rounded-lg">
                    <Briefcase className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">MiniCRM</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                            ${isActive 
                                ? 'bg-primary-600/10 text-primary-400 border border-primary-600/20' 
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                        `}
                    >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all font-medium"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
