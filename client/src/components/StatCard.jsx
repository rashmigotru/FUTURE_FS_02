const StatCard = ({ title, value, icon: Icon, color }) => {
    return (
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between shadow-lg">
            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-white">{value}</h3>
            </div>
            <div className={`p-4 rounded-xl ${color}`}>
                <Icon className="w-8 h-8 text-white" />
            </div>
        </div>
    );
};

export default StatCard;
