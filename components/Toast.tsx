import { TbX } from 'react-icons/tb';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  const colors = {
    success: 'bg-green-500/20 border-green-500/30 text-green-400',
    error: 'bg-red-500/20 border-red-500/30 text-red-400',
    warning: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
    info: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
  };

  return (
    <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-lg border ${colors[type]} flex items-center gap-3 animate-slideDown shadow-lg`}>
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onClose} className="hover:opacity-70 transition-opacity">
        <TbX size={18} />
      </button>
    </div>
  );
}