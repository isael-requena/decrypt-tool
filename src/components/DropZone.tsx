import React from 'react';

interface DropZoneProps {
    onFileSelect: (file: File) => void;
    isDragging: boolean;
    onDragStateChange: (isDragging: boolean) => void;
}

const DropZone: React.FC<DropZoneProps> = ({ onFileSelect, isDragging, onDragStateChange }) => {
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        onDragStateChange(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        onDragStateChange(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        onDragStateChange(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
                onFileSelect(file);
            } else {
                alert('Por favor, selecciona un archivo de texto (.txt)');
            }
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    };

    return (
        <div
            className={`
        relative glass-card p-12 
        transition-all duration-300 ease-in-out
        border-2 border-dashed
        ${isDragging
                    ? 'border-cyan-400 bg-cyan-500/20 scale-105'
                    : 'border-white/30 hover:border-purple-400/50 hover:bg-white/5'
                }
      `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                accept=".txt,text/plain"
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="file-input"
            />

            <div className="text-center pointer-events-none">
                <div className="mb-6">
                    <svg
                        className={`mx-auto h-20 w-20 transition-all duration-300 ${isDragging ? 'text-cyan-400 scale-110' : 'text-purple-400'
                            }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                    </svg>
                </div>

                <h3 className="text-2xl font-bold mb-3 gradient-text">
                    {isDragging ? '¡Suelta tu archivo aquí!' : 'Arrastra tu archivo .txt'}
                </h3>

                <p className="text-white/60 mb-6 text-lg">
                    o haz clic para seleccionar
                </p>

                <div className="inline-flex items-center gap-2 px-6 py-3 glass rounded-lg border border-white/20">
                    <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-white/80">Formatos soportados: .txt</span>
                </div>
            </div>
        </div>
    );
};

export default DropZone;
