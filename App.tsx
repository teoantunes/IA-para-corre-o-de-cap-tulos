
import React, { useState, useCallback } from 'react';
import { correctText } from './services/geminiService';

const MagicWandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path d="M17.293 2.293a1 1 0 011.414 0l.001.001a1 1 0 010 1.414l-11 11a1 1 0 01-1.414-1.414l11-11zM11 7a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zM7 11a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zM5 15a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zM3.293 2.293a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414z" />
    <path fillRule="evenodd" d="M3 14a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-1zM2 6a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1H3a1 1 0 01-1-1V6zm7-3a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V4a1 1 0 00-1-1H9z" clipRule="evenodd" />
  </svg>
);

const CopyIcon = ({ copied }: { copied: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    {copied ? (
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    ) : (
      <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
    )}
    <path d="M4 3a2 2 0 012-2h6a2 2 0 012 2v2h-2V3a1 1 0 00-1-1H6a1 1 0 00-1 1v6a1 1 0 001 1h2v2H6a2 2 0 01-2-2V3z" />
  </svg>
);

const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-400"></div>
    </div>
);

const WordCounter = ({ text }: { text: string }) => {
    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    return (
        <div className="text-right text-xs text-slate-400 mt-2 pr-1">
            {wordCount} {wordCount === 1 ? 'palavra' : 'palavras'}
        </div>
    );
};

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [correctedText, setCorrectedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCorrectText = useCallback(async () => {
    if (!inputText.trim()) {
      setError("Por favor, insira um texto para ser corrigido.");
      return;
    }
    setIsLoading(true);
    setError('');
    setCorrectedText('');

    try {
      const result = await correctText(inputText);
      setCorrectedText(result);
    } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('Ocorreu um erro desconhecido.');
        }
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  const handleCopy = useCallback(() => {
    if (correctedText) {
      navigator.clipboard.writeText(correctedText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  }, [correctedText]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-teal-400">Corretor de Texto Acadêmico</h1>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">
          Refine seus textos acadêmicos com um assistente especializado em educação, sexualidade e relações de gênero.
        </p>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label htmlFor="input-text" className="text-lg font-semibold mb-2 text-slate-300">Seu Texto</label>
          <textarea
            id="input-text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Cole seu texto aqui..."
            className="w-full flex-grow p-4 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none transition-shadow duration-300 resize-none scrollbar-thin"
            disabled={isLoading}
          />
          <WordCounter text={inputText} />
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="output-text" className="text-lg font-semibold text-slate-300">Texto Corrigido</label>
            <button
              onClick={handleCopy}
              disabled={!correctedText || isLoading}
              className="flex items-center px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CopyIcon copied={isCopied} />
              <span className="ml-2">{isCopied ? 'Copiado!' : 'Copiar'}</span>
            </button>
          </div>
          <div className="relative w-full flex-grow p-4 bg-slate-800 border border-slate-700 rounded-lg">
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <div className="h-full w-full overflow-y-auto scrollbar-thin">
                    {error && <p className="text-red-400">{error}</p>}
                    <pre className="whitespace-pre-wrap break-words text-slate-200 font-sans">{correctedText}</pre>
                    {!correctedText && !error && (
                         <div className="flex items-center justify-center h-full text-slate-500">
                             Aguardando texto para correção...
                         </div>
                    )}
                </div>
            )}
          </div>
           <WordCounter text={correctedText} />
        </div>
      </main>

      <footer className="mt-8 flex justify-center">
        <button
          onClick={handleCorrectText}
          disabled={isLoading || !inputText}
          className="flex items-center justify-center px-8 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100"
        >
          <MagicWandIcon />
          <span>{isLoading ? 'Corrigindo...' : 'Corrigir Texto'}</span>
        </button>
      </footer>
    </div>
  );
};

export default App;
