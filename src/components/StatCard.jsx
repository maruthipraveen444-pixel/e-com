const StatCard = ({ title, value, icon: Icon, color = 'primary', trend }) => {
  const colors = {
    primary: 'bg-primary-500/10 border-primary-500/30 text-primary-800',
    green:   'bg-accent-500/10 border-accent-500/30 text-accent-800',
    amber:   'bg-amber-500/10 border-amber-500/30 text-amber-800',
    red:     'bg-red-500/10 border-red-500/30 text-red-800',
    purple:  'bg-purple-500/10 border-purple-500/30 text-purple-800',
  };

  const iconBg = {
    primary: 'bg-primary-500/20 text-primary-700',
    green:   'bg-accent-500/20 text-accent-700',
    amber:   'bg-amber-500/20 text-amber-700',
    red:     'bg-red-500/20 text-red-700',
    purple:  'bg-purple-500/20 text-purple-700',
  };

  return (
    <div className={`card p-5 border ${colors[color]} hover:shadow-md transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sand-800 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
          <p className="text-sand-900 text-2xl font-extrabold">{value}</p>
          {trend && <p className="text-xs text-sand-700 font-medium mt-1">{trend}</p>}
        </div>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg[color]}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
