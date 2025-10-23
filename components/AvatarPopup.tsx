
import React, { useEffect } from 'react';

interface AvatarPopupProps {
    src: string;
    message: string;
    onClose: () => void;
}

const AvatarPopup: React.FC<AvatarPopupProps> = ({ src, message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 4000); // Auto-close after 4 seconds

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div 
            className="fixed bottom-8 right-8 z-50 flex items-center p-4 space-x-4 bg-gray-800 border border-purple-500/50 rounded-lg shadow-2xl animate-slide-in-up"
            role="status"
            aria-live="polite"
        >
            <img src={src} alt="Happy sloth avatar" className="w-16 h-16 rounded-full border-2 border-purple-400 object-cover bg-gray-700" />
            <p className="text-lg font-medium text-gray-200">{message}</p>
            <button onClick={onClose} aria-label="Close" className="p-1 text-gray-500 rounded-full hover:text-gray-200 hover:bg-gray-700 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
};

export default AvatarPopup;
