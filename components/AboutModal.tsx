
import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-modal-overlay-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-2xl p-6 md:p-8 max-w-2xl w-full mx-4 border border-gray-700 animate-modal-content-scale-up"
        onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
      >
        <div className="flex justify-between items-center mb-6">
          <h2 id="about-modal-title" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400">
            How It Works
          </h2>
          <button 
            onClick={onClose} 
            className="p-1 text-gray-500 rounded-full hover:text-gray-200 hover:bg-gray-700 transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4 text-gray-300">
          <p>
            This tool uses AI to add subtle, natural-sounding prosody to your text, making it perfect for Text-to-Speech (TTS) engines.
          </p>
          <ol className="list-decimal list-inside space-y-3 pl-2">
            <li>
              <span className="font-semibold text-gray-100">Upload Your File:</span> Click or drag-and-drop a plain text (.txt) or Markdown (.md) file into the upload area. This is ideal for large documents like books.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Generate SSML:</span> Click the "Generate SSML" button. The AI will begin processing your document in manageable chunks, which you can track with the progress bar.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Review the Output:</span> As each chunk is processed, the generated SSML will appear in the output box. This lets you see the AI's work in real-time.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Copy or Download:</span> Once complete, you can copy the full SSML to your clipboard or download it as a `.ssml` file, ready to be used with any standard TTS service.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
