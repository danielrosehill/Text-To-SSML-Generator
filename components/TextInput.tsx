
import React, { useCallback } from 'react';

interface TextInputProps {
  onFileSelect: (content: string, name: string) => void;
  fileName: string;
  onGenerate: () => void;
  isLoading: boolean;
  hasFile: boolean;
}

const TextInput: React.FC<TextInputProps> = ({ onFileSelect, fileName, onGenerate, isLoading, hasFile }) => {

  const processFile = useCallback((file: File) => {
    if (file.type === 'text/plain' || file.name.endsWith('.md') || file.type === 'text/markdown') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        onFileSelect(text, file.name);
      };
      reader.onerror = () => {
          alert('Error reading file.');
      };
      reader.readAsText(file);
    } else {
      alert('Invalid file type. Please upload a .txt or .md file.');
    }
  }, [onFileSelect]);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
    event.target.value = '';
  }, [processFile]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);


  return (
    <div className="flex flex-col space-y-4">
      <label className="text-lg font-semibold text-gray-300">
        Upload Your Book
      </label>
      
      <div 
        className="relative w-full p-4 border-2 border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center text-center hover:border-purple-500 transition-colors duration-200 bg-gray-800/20 group"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        >
        <label htmlFor="file-upload" className="w-full h-full cursor-pointer flex flex-col items-center justify-center py-8">
            <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept=".txt,.md,text/plain,text/markdown"
                disabled={isLoading}
            />
            <div className="text-gray-400">
                 <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-500 group-hover:text-purple-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                
                {fileName ? (
                    <div className="mt-4">
                        <p className="font-semibold text-purple-400 break-all">{fileName}</p>
                        <p className="text-sm mt-1">Click or drag to choose a different file</p>
                    </div>
                ) : (
                    <div className="mt-4">
                        <p className="font-semibold">Click to upload or drag and drop</p>
                        <p className="text-sm mt-1">TXT or MD files accepted</p>
                    </div>
                )}
            </div>
        </label>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !hasFile}
        className="self-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center shadow-lg transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Generate SSML
          </>
        )}
      </button>
    </div>
  );
};

export default TextInput;