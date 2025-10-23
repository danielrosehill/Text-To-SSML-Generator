
import React from 'react';

interface HeaderProps {
    onAboutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAboutClick }) => (
    <header className="sticky top-0 z-10 text-center p-4 md:p-6 border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div className="flex-1 text-left">
                {/*  This div is for spacing, can be used for a logo later */}
            </div>
            <div className="flex-1 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400">
                    SSML Prosody Generator
                </h1>
                <p className="mt-2 text-md md:text-lg text-gray-300">
                    Instantly convert your text into Speech Synthesis Markup Language (SSML) with AI-inferred prosody.
                </p>
            </div>
            <div className="flex-1 text-right">
                <button
                    onClick={onAboutClick}
                    className="px-4 py-2 bg-gray-700/50 text-sm font-medium text-gray-200 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-colors duration-200 flex items-center"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    About
                </button>
            </div>
        </div>
    </header>
);

export default Header;
