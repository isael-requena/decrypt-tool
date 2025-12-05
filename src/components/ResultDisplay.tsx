import React from 'react';
import { type EncryptionType } from '../utils/crypto';

interface ResultDisplayProps {
    content: string;
    method: EncryptionType;
    onDownload: () => void;
    onCopy: () => void;
    copied: boolean;
}

const methodNames: Record<EncryptionType, string> = {
    'base64': 'Base64',
    'aes': 'AES',
    'des': 'DES',
    'triple-des': 'Triple DES',
    'rabbit': 'Rabbit',
    'rc4': 'RC4',
    'unknown': 'Desconocido'
};

const methodColors: Record<EncryptionType, string> = {
    'base64': 'from-blue-500 to-cyan-500',
    'aes': 'from-purple-500 to-pink-500',
    'des': 'from-green-500 to-emerald-500',
    'triple-des': 'from-orange-500 to-red-500',
    'rabbit': 'from-yellow-500 to-orange-500',
    'rc4': 'from-indigo-500 to-purple-500',
    'unknown': 'from-gray-500 to-gray-600'
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, method, onDownload, onCopy, copied }) => {
    return (
        <div className="glass-card p-8 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <svg className="h-7 w-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <h3 className="text-2xl font-bold text-white">¡Desencriptado exitosamente!</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-white/60">Método detectado:</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${methodColors[method]} text-white`}>
                                {methodNames[method]}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative">
                <div className="absolute top-3 right-3 flex gap-2 z-10">
                    <button
                        onClick={onCopy}
                        className="
              px-4 py-2 
              bg-white/10 hover:bg-white/20 
              border border-white/20 
              rounded-lg 
              text-white text-sm font-medium
              transition-all duration-200
              flex items-center gap-2
            "
                    >
                        {copied ? (
                            <>
                                <svg className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Copiado
                            </>
                        ) : (
                            <>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copiar
                            </>
                        )}
                    </button>
                </div>

                <div className="
          bg-black/40 backdrop-blur-sm
          border border-white/20 
          rounded-xl p-6 pr-32
          max-h-96 overflow-y-auto
          custom-scrollbar
        ">
                    <pre className="text-white font-mono text-sm whitespace-pre-wrap break-words">
                        {content}
                    </pre>
                </div>
            </div>

            <div className="mt-6 flex gap-4">
                <button
                    onClick={onDownload}
                    className="
            flex-1
            px-6 py-4
            bg-gradient-to-r from-purple-600 to-pink-600
            hover:from-purple-700 hover:to-pink-700
            rounded-xl
            text-white font-semibold
            transition-all duration-200
            shadow-lg shadow-purple-500/50
            hover:shadow-xl hover:shadow-purple-500/60
            hover:scale-105
            flex items-center justify-center gap-3
          "
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Descargar como .txt
                </button>
            </div>

            <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.5);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 51, 234, 0.7);
        }
      `}</style>
        </div>
    );
};

export default ResultDisplay;
