import React from 'react';

interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    placeholder?: string;
}

const TextInput: React.FC<TextInputProps> = ({ value, onChange, onBlur, placeholder }) => {
    return (
        <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-4">
                <svg className="h-6 w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <h3 className="text-xl font-semibold text-white">
                    O pega tu texto encriptado
                </h3>
            </div>

            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                placeholder={placeholder || "Pega aquí tu texto encriptado..."}
                className="
          w-full h-48 p-4 
          bg-black/30 backdrop-blur-sm
          border border-white/20 
          rounded-xl 
          text-white placeholder-white/40
          focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent
          resize-none
          transition-all duration-300
          font-mono text-sm
        "
            />

            <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Soporta Base64, AES, DES, TripleDES, Rabbit, RC4</span>
            </div>
        </div>
    );
};

export default TextInput;
