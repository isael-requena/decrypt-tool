import { useState, useCallback, useRef } from 'react';
import DropZone from './components/DropZone';
import TextInput from './components/TextInput';
import ResultDisplay from './components/ResultDisplay';
import { decryptText, downloadAsTextFile, type EncryptionType } from './utils/crypto';

interface DecryptResult {
  content: string;
  method: EncryptionType;
}

function App() {
  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<DecryptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customPassword, setCustomPassword] = useState('');

  // Referencia para scroll automático y foco
  const processingRef = useRef<HTMLDivElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const scrollToSection = (element: HTMLElement | null) => {
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const processDecryption = useCallback(async (text: string, password?: string) => {
    setIsProcessing(true);
    setError(null);
    setResult(null);

    // Scroll al indicador de carga
    scrollToSection(processingRef.current);

    // Simulamos un pequeño delay para mostrar el estado de carga
    await new Promise(resolve => setTimeout(resolve, 500));

    const decryptionResult = decryptText(text, password);

    if (decryptionResult.success) {
      setResult({
        content: decryptionResult.content,
        method: decryptionResult.method
      });
      setError(null);
      // El scroll al resultado se manejará en un useEffect o tras el render
      // Pero como estamos en una función async, podemos intentar hacerlo aquí también si el render es rápido
      setTimeout(() => {
        const resultElement = document.getElementById('result-section');
        if (resultElement) scrollToSection(resultElement);
      }, 100);

    } else {
      setError(decryptionResult.error || 'No se pudo desencriptar el contenido');
      setResult(null);
    }

    setIsProcessing(false);
  }, []);

  const handleFileSelect = useCallback(async (file: File) => {
    const text = await file.text();
    setInputText(text);

    // En lugar de procesar inmediatamente, hacemos foco en el input de contraseña
    // para que el usuario pueda ingresarla si la tiene.
    setTimeout(() => {
      if (passwordInputRef.current) {
        passwordInputRef.current.focus();
        passwordInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }, []);

  const handleDecrypt = useCallback(() => {
    if (inputText.trim()) {
      processDecryption(inputText, customPassword || undefined);
    }
  }, [inputText, processDecryption, customPassword]);

  // Manejador para cuando el usuario deja de escribir en el texto principal
  const handleBlur = useCallback(() => {
    if (inputText.trim() && !result && !isProcessing) {
      processDecryption(inputText, customPassword || undefined);
    }
  }, [inputText, result, isProcessing, processDecryption, customPassword]);

  // Manejador para cuando se sale del input de contraseña
  const handlePasswordBlur = useCallback(() => {
    if (inputText.trim() && !isProcessing) {
      processDecryption(inputText, customPassword || undefined);
    }
  }, [inputText, isProcessing, processDecryption, customPassword]);

  // Manejador para la tecla Enter en el input de contraseña
  const handlePasswordKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleDecrypt();
    }
  }, [handleDecrypt]);

  const handleDownload = useCallback(() => {
    if (result) {
      downloadAsTextFile(result.content);
    }
  }, [result]);

  const handleCopy = useCallback(async () => {
    if (result && result.content) {
      try {
        // Intento 1: API Moderna
        await navigator.clipboard.writeText(result.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.warn('Clipboard API falló, intentando método fallback...', err);

        // Intento 2: Fallback tradicional (textarea temporal)
        try {
          const textArea = document.createElement("textarea");
          textArea.value = result.content;

          // Asegurar que no afecte el layout visualmente
          textArea.style.position = "fixed";
          textArea.style.left = "-9999px";
          textArea.style.top = "0";

          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();

          const successful = document.execCommand('copy');
          document.body.removeChild(textArea);

          if (successful) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } else {
            console.error('Fallback copy failed.');
          }
        } catch (err2) {
          console.error('No se pudo copiar el texto:', err2);
        }
      }
    }
  }, [result]);

  const handleReset = useCallback(() => {
    setInputText('');
    setResult(null);
    setError(null);
    setCustomPassword('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-4 glass rounded-2xl">
              <svg className="h-12 w-12 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl font-extrabold mb-4">
            <span className="gradient-text">Decrypter Tool</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-3">
            Desencripta archivos y texto encriptados con <span className="text-purple-400 font-semibold">crypto-js</span>
          </p>
          <p className="text-sm text-white/50 max-w-xl mx-auto">
            Especializado en AES, DES, TripleDES, Rabbit, RC4 y Base64
          </p>

          {/* Encryption methods badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-semibold text-white shadow-lg">
              AES (Crypto-JS)
            </span>
            {['DES', 'TripleDES', 'Rabbit', 'RC4', 'Base64'].map((method) => (
              <span
                key={method}
                className="px-4 py-2 glass rounded-full text-sm font-medium text-white/80 border border-white/20"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Drop Zone */}
          <DropZone
            onFileSelect={handleFileSelect}
            isDragging={isDragging}
            onDragStateChange={setIsDragging}
          />

          {/* Text Input */}
          <TextInput
            value={inputText}
            onChange={setInputText}
            onBlur={handleBlur}
          />

          {/* Password Input - Más prominente */}
          <div className="glass-card p-6 border-2 border-purple-500/30">
            <div className="flex items-start gap-3 mb-4">
              <svg className="h-6 w-6 text-purple-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">
                  Contraseña de desencriptación
                </h3>
                <p className="text-sm text-white/60">
                  <span className="text-purple-400 font-medium">Importante:</span> Si tu texto fue encriptado con crypto-js y una contraseña específica, ingrésala aquí para desencriptar correctamente.
                </p>
              </div>
            </div>

            <div className="relative">
              <input
                ref={passwordInputRef}
                type="text"
                value={customPassword}
                onChange={(e) => setCustomPassword(e.target.value)}
                onKeyDown={handlePasswordKeyDown}
                onBlur={handlePasswordBlur}
                placeholder="Ingresa la contraseña..."
                className="
                  w-full p-4 pr-44
                  bg-black/30 backdrop-blur-sm
                  border border-white/20
                  rounded-xl
                  text-white placeholder-white/40
                  focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent
                  transition-all duration-300
                "
              />

              <button
                onClick={handleDecrypt}
                className="
                  absolute right-2 top-2 bottom-2
                  px-4
                  bg-purple-600/80 hover:bg-purple-600
                  rounded-lg
                  text-white text-sm font-semibold
                  transition-all duration-200
                  flex items-center gap-2
                  backdrop-blur-md
                  border border-white/10
                "
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                Desencriptar
              </button>
            </div>

            {customPassword && (
              <div className="mt-3 flex items-center gap-2 text-sm text-green-400">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Contraseña lista para usar</span>
              </div>
            )}
          </div>

          {/* Loading */}
          {isProcessing && (
            <div ref={processingRef} className="glass-card p-12 text-center animate-slide-up">
              <div className="inline-flex items-center gap-4">
                <div className="w-8 h-8 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
                <span className="text-white text-lg font-medium">Procesando...</span>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="glass-card p-6 border-2 border-red-500/50 bg-red-500/10 animate-slide-up">
              <div className="flex items-start gap-3">
                <svg className="h-6 w-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-400 mb-1">Error al desencriptar</h3>
                  <p className="text-white/80">{error}</p>
                  <p className="text-sm text-white/60 mt-2">
                    Asegúrate de que el contenido esté correctamente encriptado o intenta proporcionar la contraseña correcta.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div id="result-section">
              <ResultDisplay
                content={result.content}
                method={result.method}
                onDownload={handleDownload}
                onCopy={handleCopy}
                copied={copied}
              />

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="
                  w-full px-6 py-4
                  glass
                  hover:bg-white/10
                  rounded-xl
                  text-white font-medium
                  transition-all duration-200
                  border border-white/20
                  mt-6
                  flex items-center justify-center gap-2
                "
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Desencriptar otro archivo
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/50 text-sm">
          <p>Soporta múltiples métodos de encriptación con detección automática</p>
          <p className="mt-2">Tus archivos se procesan localmente en tu navegador</p>
        </div>
      </div>
    </div>
  );
}

export default App;
