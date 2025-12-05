# 🔓 Modern Decrypter Tool

Una herramienta de desencriptación de alto rendimiento, diseñada con una estética moderna de **Glassmorphism** y centrada en una experiencia de usuario fluida. Procesa archivos y textos encriptados localmente en tu navegador utilizando `crypto-js`.

![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite)

## ✨ Características Principales

Esta no es una simple herramienta de texto, está pensada para productividad y facilidad de uso:

- **🚀 Desencriptación Automática Inteligente**:
  - Detecta automáticamente cuando terminas de escribir o pegas texto (`onBlur`) e intenta desencriptar al instante.
  - Scroll automático hacia los resultados para una experiencia fluida.

- **📂 Soporte Multi-línea Avanzado**:
  - Capaz de procesar listas masivas de strings encriptados.
  - Identifica y desencripta línea por línea, ideal para logs o bases de datos exportadas.

- **🔐 Seguridad y Privacidad Primero**:
  - **100% Client-Side**: Ningún dato sale de tu navegador. Todo el procesamiento ocurre localmente en tu máquina.
  - Soporte robusto para algoritmos de `crypto-js`:
    - AES (Estándar avanzado)
    - DES & TripleDES
    - Rabbit
    - RC4
    - Detección automática de Base64

- **💎 Interfaz Premium (Glassmorphism)**:
  - Diseño moderno con efectos de vidrio esmerilado, gradientes dinámicos y animaciones suaves.
  - Botones de acción rápida integrados ergonómicamente.

- **🛠 Herramientas de Productividad**:
  - **Drag & Drop**: Arrastra tus archivos `.txt` directamente.
  - **Quick Copy**: Copiado al portapapeles a prueba de fallos (compatible con todos los navegadores).
  - **Descarga Directa**: Guarda tus resultados desencriptados como archivo de texto.

## 🚀 Instalación y Uso Local

Sigue estos pasos para ejecutar el proyecto en tu máquina:

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/isael-requena/decrypter-tool.git
   cd decrypter-tool
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`.

## 📖 Guía de Uso

### 1. Desencriptación Rápida
Simplemente pega tu texto encriptado en el área principal. Al hacer clic fuera del cuadro, la herramienta intentará desencriptar automáticamente si no se requiere contraseña.

### 2. Archivos con Contraseña
Si tu archivo está encriptado con **AES** (u otro algoritmo de `crypto-js`) y usa contraseña:
1. Escribe la contraseña en el campo **"Contraseña de desencriptación"**.
2. Presiona `Enter` o haz clic en el botón "Desencriptar" dentro del mismo input.

### 3. Archivos Masivos
Arrastra tu archivo `.txt` a la zona de carga. La herramienta procesará cada línea por separado y te entregará un resultado limpio con todo el contenido legible.

## 🛠 Tecnologías Utilizadas

- **Frontend**: React 19 + TypeScript
- **Estilos**: Tailwind CSS (con configuración personalizada de temas y animaciones)
- **Criptografía**: Librería `crypto-js`
- **Build Tool**: Vite

---
Hecho con 💜 por [Isael Requena]
