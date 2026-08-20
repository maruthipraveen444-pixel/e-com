const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    {Icon && (
      <div className="w-20 h-20 rounded-2xl bg-sand-300 border border-sand-400 flex items-center justify-center mb-5">
        <Icon className="w-9 h-9 text-sand-700" />
      </div>
    )}
    <h3 className="text-sand-900 font-bold text-lg mb-2">{title}</h3>
    {description && <p className="text-sand-700 text-sm max-w-xs font-medium">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
