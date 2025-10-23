
import React, { useState, useCallback, useRef } from 'react';
import { generateSsml, validateSsml, generateSlothAvatars } from './services/geminiService';
import Header from './components/Header';
import TextInput from './components/TextInput';
import SsmlOutput from './components/SmlOutput';
import LoadingState from './components/LoadingState';
import AvatarPopup from './components/AvatarPopup';
import AboutModal from './components/AboutModal';

const CHUNK_SIZE = 15000; // Characters per chunk

const chunkText = (text: string, size: number): string[] => {
    const chunks: string[] = [];
    for (let i = 0; i < text.length; i += size) {
        chunks.push(text.substring(i, i + size));
    }
    return chunks;
};


const App: React.FC = () => {
    const [fileContent, setFileContent] = useState<string>('');
    const [fileName, setFileName] = useState<string>('');
    const [ssmlOutput, setSsmlOutput] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [progress, setProgress] = useState<[number, number] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const cancellationRef = useRef(false);
    
    const [avatars, setAvatars] = useState<string[]>([]);
    const [currentAvatar, setCurrentAvatar] = useState<{ src: string; message: string } | null>(null);
    const avatarTimeoutRef = useRef<number | null>(null);
    const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);

    const handleFileSelect = useCallback((content: string, name: string) => {
        setFileContent(content);
        setFileName(name);
        setSsmlOutput('');
        setError(null);
    }, []);

    const showAvatar = useCallback((src: string, message: string) => {
        if (avatarTimeoutRef.current) {
            clearTimeout(avatarTimeoutRef.current);
        }
        setCurrentAvatar({ src, message });
        avatarTimeoutRef.current = window.setTimeout(() => {
            setCurrentAvatar(null);
        }, 4000); // Display for 4 seconds
    }, []);

    const handleCancel = useCallback(() => {
        cancellationRef.current = true;
        setIsLoading(false);
        setLoadingMessage('');
        setProgress(null);
        setCurrentAvatar(null);
        if(avatarTimeoutRef.current) clearTimeout(avatarTimeoutRef.current);
    }, []);

    const handleGenerateSsml = useCallback(async () => {
        if (!fileContent.trim() || isLoading) return;

        cancellationRef.current = false;
        setIsLoading(true);
        setError(null);
        setSsmlOutput('');
        
        setLoadingMessage('Waking up the sloths...');
        const generatedAvatars = await generateSlothAvatars(3);
        if (generatedAvatars.length > 0) {
            setAvatars(generatedAvatars);
        }

        const chunks = chunkText(fileContent, CHUNK_SIZE);
        const totalChunks = chunks.length;
        let fullSsmlOutput = '';

        try {
            for (let i = 0; i < totalChunks; i++) {
                if (cancellationRef.current) break;

                const chunk = chunks[i];
                const chunkNumber = i + 1;
                setProgress([chunkNumber, totalChunks]);
                setLoadingMessage(`Generating SSML (Chunk ${chunkNumber} of ${totalChunks})...`);

                // We ask the model to generate a full SSML document for each chunk
                const result = await generateSsml(chunk);
                if (cancellationRef.current) break;

                setLoadingMessage(`Validating SSML (Chunk ${chunkNumber} of ${totalChunks})...`);
                const isValid = await validateSsml(result);
                if (cancellationRef.current) break;

                if (!isValid) {
                    throw new Error(`Generated SSML for chunk ${chunkNumber} failed validation.`);
                }
                
                // Extract content from within the <speak> tags to combine them
                const chunkContent = result.replace(/<speak>|<\/speak>/g, '').trim();
                fullSsmlOutput += (fullSsmlOutput ? '\n' : '') + chunkContent;
                setSsmlOutput(`<speak>\n${fullSsmlOutput}\n</speak>`);


                // Avatar display logic
                if (generatedAvatars.length > 0) {
                    if (chunkNumber === 1) {
                        showAvatar(generatedAvatars[0], "First chunk is here!");
                    } else if (chunkNumber % 5 === 0 && chunkNumber < totalChunks) {
                        const avatarIndex = ((Math.floor(chunkNumber / 5)) % (generatedAvatars.length - 1)) + 1;
                        showAvatar(generatedAvatars[avatarIndex] || generatedAvatars[0], `Chunk ${chunkNumber} done! Keepin' it slow and steady.`);
                    }
                }
            }
             if (!cancellationRef.current && generatedAvatars.length > 0) {
                const finalAvatar = generatedAvatars[2] || generatedAvatars[0];
                showAvatar(finalAvatar, "All done! Time for a nap... I mean, download.");
            }

        } catch (err) {
            if (!cancellationRef.current) {
                const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
                setError(errorMessage);
            }
        } finally {
            if (!cancellationRef.current) {
                setIsLoading(false);
                setLoadingMessage('');
                setProgress(null);
            }
        }
    }, [fileContent, isLoading, showAvatar]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
            <Header onAboutClick={() => setIsAboutModalOpen(true)} />
            <main className="max-w-4xl mx-auto p-4 md:p-8">
                <TextInput 
                    onFileSelect={handleFileSelect}
                    fileName={fileName}
                    onGenerate={handleGenerateSsml} 
                    isLoading={isLoading} 
                    hasFile={!!fileContent} 
                />

                {isLoading && (
                    <LoadingState 
                        message={loadingMessage}
                        onCancel={handleCancel}
                        progress={progress}
                    />
                )}

                {error && (
                    <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg animate-fade-in" role="alert">
                        <p className="font-bold">An Error Occurred</p>
                        <p>{error}</p>
                    </div>
                )}
                
                {ssmlOutput && !isLoading && (
                    <SsmlOutput ssmlOutput={ssmlOutput} />
                )}
            </main>
            {currentAvatar && (
                <AvatarPopup
                    src={currentAvatar.src}
                    message={currentAvatar.message}
                    onClose={() => setCurrentAvatar(null)}
                />
            )}
            <AboutModal 
                isOpen={isAboutModalOpen} 
                onClose={() => setIsAboutModalOpen(false)} 
            />
        </div>
    );
};

export default App;