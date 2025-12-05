import CryptoJS from 'crypto-js';

export type EncryptionType = 'base64' | 'aes' | 'des' | 'triple-des' | 'rabbit' | 'rc4' | 'unknown';

export interface DecryptionResult {
    success: boolean;
    content: string;
    method: EncryptionType;
    error?: string;
}

// Función mejorada para detectar y decodificar Base64
function tryBase64(text: string): { success: boolean; content: string } {
    try {
        const cleanText = text.trim();

        // Verificar si parece Base64 (más flexible)
        const base64Regex = /^[A-Za-z0-9+/\r\n]+={0,2}$/;
        if (!base64Regex.test(cleanText.replace(/\s/g, ''))) {
            return { success: false, content: '' };
        }

        // Intentar decodificar
        const decoded = atob(cleanText.replace(/\s/g, ''));

        // Verificar que el resultado sea texto legible (más permisivo)
        if (decoded.length > 0) {
            // Permitir caracteres imprimibles y saltos de línea
            const hasValidContent = /[\x20-\x7E\u00A0-\uFFFF]/.test(decoded);
            if (hasValidContent) {
                return { success: true, content: decoded };
            }
        }

        return { success: false, content: '' };
    } catch {
        return { success: false, content: '' };
    }
}

// Función mejorada para descifrar con crypto-js AES
function tryAESDecrypt(ciphertext: string, password: string): string {
    try {
        // Limpiar el texto de entrada
        const cleanCiphertext = ciphertext.trim();

        // Intentar descifrar directamente
        const decrypted = CryptoJS.AES.decrypt(cleanCiphertext, password);
        const decoded = decrypted.toString(CryptoJS.enc.Utf8);

        // Validar que el resultado no esté vacío
        if (decoded && decoded.length > 0) {
            return decoded;
        }

        return '';
    } catch (error) {
        console.error('Error en AES decrypt:', error);
        return '';
    }
}

// Función para descifrar con otros algoritmos de crypto-js
function tryCryptoJSDecrypt(ciphertext: string, password: string, algorithm: 'DES' | 'TripleDES' | 'Rabbit' | 'RC4'): string {
    try {
        const cleanCiphertext = ciphertext.trim();
        let decrypted;

        switch (algorithm) {
            case 'DES':
                decrypted = CryptoJS.DES.decrypt(cleanCiphertext, password);
                break;
            case 'TripleDES':
                decrypted = CryptoJS.TripleDES.decrypt(cleanCiphertext, password);
                break;
            case 'Rabbit':
                decrypted = CryptoJS.Rabbit.decrypt(cleanCiphertext, password);
                break;
            case 'RC4':
                decrypted = CryptoJS.RC4.decrypt(cleanCiphertext, password);
                break;
        }

        const decoded = decrypted.toString(CryptoJS.enc.Utf8);

        if (decoded && decoded.length > 0) {
            return decoded;
        }

        return '';
    } catch (error) {
        console.error(`Error en ${algorithm} decrypt:`, error);
        return '';
    }
}

// Función para procesar una sola línea de texto encriptado
function decryptSingleLine(line: string, customPassword?: string): { success: boolean; content: string; method: EncryptionType } {
    const trimmedLine = line.trim();

    if (!trimmedLine) {
        return { success: false, content: '', method: 'unknown' };
    }

    // Si hay contraseña, intentar con crypto-js
    if (customPassword && customPassword.trim().length > 0) {
        // Intentar AES
        const aesResult = tryAESDecrypt(trimmedLine, customPassword);
        if (aesResult) {
            return { success: true, content: aesResult, method: 'aes' };
        }

        // Intentar otros algoritmos
        const algorithms: Array<{ name: EncryptionType; algo: 'DES' | 'TripleDES' | 'Rabbit' | 'RC4' }> = [
            { name: 'des', algo: 'DES' },
            { name: 'triple-des', algo: 'TripleDES' },
            { name: 'rabbit', algo: 'Rabbit' },
            { name: 'rc4', algo: 'RC4' }
        ];

        for (const { name, algo } of algorithms) {
            const result = tryCryptoJSDecrypt(trimmedLine, customPassword, algo);
            if (result) {
                return { success: true, content: result, method: name };
            }
        }
    }

    // Intentar Base64
    const base64Result = tryBase64(trimmedLine);
    if (base64Result.success) {
        return { success: true, content: base64Result.content, method: 'base64' };
    }

    // Intentar con contraseñas comunes
    const commonPasswords = ['password', '123456', 'admin', 'secret', 'default', 'key', 'pass', 'test'];

    for (const pwd of commonPasswords) {
        const result = tryAESDecrypt(trimmedLine, pwd);
        if (result) {
            return { success: true, content: result, method: 'aes' };
        }
    }

    return { success: false, content: trimmedLine, method: 'unknown' };
}

// Función principal para descifrar texto
export function decryptText(encryptedText: string, customPassword?: string): DecryptionResult {
    if (!encryptedText || encryptedText.trim().length === 0) {
        return {
            success: false,
            content: '',
            method: 'unknown',
            error: 'El texto está vacío'
        };
    }

    const text = encryptedText.trim();

    // Detectar si hay múltiples líneas de texto encriptado
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    if (lines.length > 1) {
        // console.log(`Detectadas ${lines.length} líneas de texto encriptado. Procesando cada una...`);

        const results: string[] = [];
        let successCount = 0;
        let detectedMethod: EncryptionType = 'unknown';

        for (let i = 0; i < lines.length; i++) {
            const lineResult = decryptSingleLine(lines[i], customPassword);

            if (lineResult.success) {
                results.push(lineResult.content);
                successCount++;
                if (detectedMethod === 'unknown') {
                    detectedMethod = lineResult.method;
                }
                // console.log(`✓ Línea ${i + 1}/${lines.length} desencriptada con ${lineResult.method}`);
            } else {
                results.push(`[ERROR: No se pudo desencriptar la línea ${i + 1}]`);
                console.log(`✗ Línea ${i + 1}/${lines.length} no pudo ser desencriptada`);
            }
        }

        if (successCount > 0) {
            return {
                success: true,
                content: results.join('\n'),
                method: detectedMethod,
            };
        } else {
            return {
                success: false,
                content: '',
                method: 'unknown',
                error: `No se pudo desencriptar ninguna de las ${lines.length} líneas. Verifica la contraseña y el formato.`
            };
        }
    }

    // Si es una sola línea, usar el flujo original
    const singleResult = decryptSingleLine(text, customPassword);

    if (singleResult.success) {
        // console.log(`✓ Desencriptado con ${singleResult.method}`);
        return {
            success: true,
            content: singleResult.content,
            method: singleResult.method
        };
    }

    // Si proporcionó contraseña pero falló
    if (customPassword && customPassword.trim().length > 0) {
        // console.log('✗ Ningún método funcionó con la contraseña proporcionada');
        return {
            success: false,
            content: '',
            method: 'unknown',
            error: 'La contraseña proporcionada no es correcta o el método de encriptación no es compatible. Verifica que el texto esté completo y correctamente copiado.'
        };
    }

    // Si nada funcionó
    return {
        success: false,
        content: '',
        method: 'unknown',
        error: 'No se pudo desencriptar. Por favor verifica:\n• Que el texto encriptado esté completo\n• Que hayas proporcionado la contraseña correcta\n• Que el texto fue encriptado con crypto-js (AES, DES, etc.)'
    };
}

// Función para descargar contenido como archivo .txt
export function downloadAsTextFile(content: string, filename: string = 'desencriptado.txt') {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
