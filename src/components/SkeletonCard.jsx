const SkeletonCard = () => (
  <div className="card overflow-hidden flex flex-col animate-pulse">
    <div className="aspect-square skeleton" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-4 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/2 rounded" />
      <div className="flex justify-between items-center mt-2">
        <div className="skeleton h-6 w-20 rounded" />
        <div className="skeleton h-9 w-9 rounded-xl" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
