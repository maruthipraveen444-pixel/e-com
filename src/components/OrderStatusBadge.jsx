const STATUS_CONFIG = {
  Pending:   { class: 'bg-amber-100 text-amber-900 border-amber-300 font-bold' },
  Confirmed: { class: 'bg-blue-100 text-blue-900 border-blue-300 font-bold' },
  Shipped:   { class: 'bg-purple-100 text-purple-900 border-purple-300 font-bold' },
  Delivered: { class: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold' },
  Cancelled: { class: 'bg-red-100 text-red-900 border-red-300 font-bold' },
};

const OrderStatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  return (
    <span className={`badge border text-xs ${config.class}`}>
      {status}
    </span>
  );
};

export default OrderStatusBadge;
