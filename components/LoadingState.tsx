
import React from 'react';

interface LoadingStateProps {
    message: string;
    onCancel: () => void;
    progress: [number, number] | null;
}

const LoadingState: React.FC<LoadingStateProps> = ({ message, onCancel, progress }) => {
    const progressPercentage = progress ? (progress[0] / progress[1]) * 100 : 0;

    return (
        <div className="mt-8 flex flex-col items-center justify-center space-y-4 p-8 bg-gray-800/50 rounded-lg border-2 border-dashed border-gray-700 animate-fade-in">
            <svg className="animate-spin h-8 w-8 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg font-semibold text-gray-300 text-center">{message}</p>
            
            {progress && (
                <div className="w-full max-w-md pt-2">
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div 
                            className="bg-purple-600 h-2.5 rounded-full transition-all duration-300 ease-in-out" 
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>
            )}
            
            <p className="text-sm text-gray-500">This may take a moment for large files...</p>

            <button
                onClick={onCancel}
                className="mt-4 px-4 py-2 bg-gray-700 text-sm font-medium text-gray-200 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 transition-colors duration-200"
            >
                Cancel
            </button>
        </div>
    );
};

export default LoadingState;
