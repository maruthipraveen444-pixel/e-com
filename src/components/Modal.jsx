import { X, AlertTriangle } from 'lucide-react';

const Modal = ({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm', confirmClass = 'btn-danger', loading = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-md animate-slide-up shadow-2xl bg-sand-200 border border-sand-400 text-sand-900">
        <button onClick={onClose} className="absolute top-4 right-4 p-1 text-sand-700 hover:text-sand-900 transition-colors">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-700" />
          </div>
          <div>
            <h3 className="text-sand-900 font-bold text-lg mb-1">{title}</h3>
            <p className="text-sand-800 text-sm font-medium">{message}</p>
          </div>
        </div>

        <div className="flex gap-3 mt-6 justify-end">
          <button onClick={onClose} className="btn-secondary text-sm py-2 px-4" disabled={loading}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`${confirmClass} text-sm py-2 px-4`}
            disabled={loading}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
