export default function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-green-950 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative p-6 border border-green-700">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-green-300 hover:text-green-100 text-xl font-bold"
          >
            &times;
          </button>
          {children}
        </div>
      </div>
    );
  }
  