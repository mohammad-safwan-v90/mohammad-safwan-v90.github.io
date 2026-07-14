import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MessageSquare, CheckCircle, AlertCircle, X } from 'lucide-react';
import { ToastItem } from '../types';

interface ToastContainerProps {
  toasts: ToastItem[];
  onRemove: (id: string) => void;
}

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  const getIcon = (item: ToastItem) => {
    switch (item.iconType) {
      case 'mail':
        return <Mail className="w-4 h-4 text-brand animate-pulse" />;
      case 'whatsapp':
        return <MessageSquare className="w-4 h-4 text-emerald-400 animate-bounce" />;
      case 'phone':
        return <Phone className="w-4 h-4 text-blue-400" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      default:
        return item.type === 'success' ? (
          <CheckCircle className="w-4 h-4 text-emerald-400" />
        ) : (
          <AlertCircle className="w-4 h-4 text-amber-400" />
        );
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/30';
      case 'warning':
        return 'border-amber-500/30';
      default:
        return 'border-brand/30';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 max-w-sm w-full px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
            className={`glass-card bg-neutral-950/95 border ${getBorderColor(toast.type)} p-4 rounded-xl shadow-2xl relative overflow-hidden flex items-start space-x-3 text-left`}
          >
            {/* Left side Accent line */}
            <div 
              className={`absolute left-0 top-0 bottom-0 w-1 ${
                toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'warning' ? 'bg-amber-500' : 'bg-brand'
              }`}
            />

            {/* Icon */}
            <div className="p-2 bg-neutral-900 border border-white/5 rounded-lg text-white shrink-0 mt-0.5">
              {getIcon(toast)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pr-4">
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider">{toast.title}</h4>
              <p className="text-[11px] text-text-secondary mt-1 leading-relaxed font-sans">{toast.message}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => onRemove(toast.id)}
              className="p-1 text-text-muted hover:text-white rounded-md transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Premium shrinking progress bar indicator */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 5, ease: 'linear' }}
              className={`absolute bottom-0 left-0 h-0.5 ${
                toast.type === 'success' ? 'bg-emerald-500/40' : toast.type === 'warning' ? 'bg-amber-500/40' : 'bg-brand/40'
              }`}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
