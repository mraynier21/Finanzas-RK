
import React, { useState, useCallback } from 'react';
import { editImageWithGemini } from '../services/geminiService';

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
);


const ImageEditor: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setOriginalImage(reader.result as string);
                setEditedImage(null); // Reset edited image on new upload
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = useCallback(async () => {
        if (!originalImage || !prompt) {
            setError('Por favor, sube una imagen y escribe una instrucción.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setEditedImage(null);
        try {
            const base64Data = originalImage.split(',')[1];
            const mimeType = originalImage.split(';')[0].split(':')[1];
            
            const newImageBase64 = await editImageWithGemini(base64Data, mimeType, prompt);
            setEditedImage(`data:image/png;base64,${newImageBase64}`);
        } catch (err) {
            console.error(err);
            setError('Ocurrió un error al editar la imagen. Inténtalo de nuevo.');
        } finally {
            setIsLoading(false);
        }
    }, [originalImage, prompt]);

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-text-primary">Editor de Imágenes con IA</h1>
                <p className="text-lg text-text-secondary mt-2">Sube una imagen y descríbe los cambios que quieres hacer.</p>
            </div>

            <div className="bg-surface rounded-xl shadow-lg p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {!originalImage ? (
                         <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:bg-background transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
                                <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Haz clic para subir</span> o arrastra y suelta</p>
                                <p className="text-xs text-gray-500">PNG, JPG, WEBP (MAX. 4MB)</p>
                            </div>
                            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                    ) : (
                         <div className="w-full h-64 flex items-center justify-center">
                            <img src={originalImage} alt="Original" className="max-h-full max-w-full object-contain rounded-lg" />
                         </div>
                    )}
                   
                    <div className="space-y-4">
                         <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Ej: Añade un filtro retro, cambia el fondo a una playa, haz que parezca una pintura al óleo..."
                            className="w-full h-32 p-3 bg-background border border-gray-600 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary sm:text-sm resize-none"
                            disabled={!originalImage || isLoading}
                        />
                        <button
                            onClick={handleGenerate}
                            disabled={!originalImage || !prompt || isLoading}
                            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-background disabled:bg-gray-500 disabled:cursor-not-allowed transition-all"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generando...
                                </>
                            ) : (
                                <>
                                  <SparklesIcon className="w-5 h-5"/>
                                   Generar Edición
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {error && <p className="text-red-400 text-center mb-4">{error}</p>}
            
            {editedImage && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="text-center">
                        <h3 className="text-xl font-semibold mb-4 text-text-secondary">Original</h3>
                        <div className="bg-surface rounded-xl p-4 shadow-lg">
                           <img src={originalImage!} alt="Original" className="w-full h-auto rounded-lg" />
                        </div>
                     </div>
                     <div className="text-center">
                        <h3 className="text-xl font-semibold mb-4 text-secondary">Editada con IA</h3>
                         <div className="bg-surface rounded-xl p-4 shadow-lg">
                           <img src={editedImage} alt="Edited by AI" className="w-full h-auto rounded-lg" />
                        </div>
                     </div>
                 </div>
            )}
        </div>
    );
};

export default ImageEditor;
