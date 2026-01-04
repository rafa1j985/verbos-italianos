
import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { VERBS } from './constants';
import { PronounKey, PRONOUN_LABELS, Conjugation } from './types';
import ConjugationRow from './components/ConjugationRow';

const INITIAL_INPUTS: Conjugation = {
  io: '',
  tu: '',
  lui_lei: '',
  noi: '',
  voi: '',
  loro: ''
};

const App: React.FC = () => {
  // Estado ultra-simples: qual verbo estamos, o que foi digitado, e se já verificou
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputs, setInputs] = useState<Conjugation>(INITIAL_INPUTS);
  const [status, setStatus] = useState<'editing' | 'checked'>('editing');

  // Referências para foco automático
  const firstInputRef = useRef<HTMLInputElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const currentVerb = VERBS[currentIndex];
  const pronounKeys = Object.keys(PRONOUN_LABELS) as PronounKey[];

  // Focar no primeiro input quando mudar de verbo
  useEffect(() => {
    if (status === 'editing' && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [currentIndex, status]);

  // Focar no botão "Próximo" após verificar
  useEffect(() => {
    if (status === 'checked' && nextButtonRef.current) {
      nextButtonRef.current.focus();
    }
  }, [status]);

  const handleInputChange = (key: PronounKey, value: string) => {
    if (status === 'checked') return; // Bloqueia edição após verificar
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleCheck = () => {
    setStatus('checked');
  };

  const handleNext = () => {
    if (currentIndex < VERBS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Reiniciar lista
      setCurrentIndex(0);
    }
    setInputs(INITIAL_INPUTS);
    setStatus('editing');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (status === 'editing') {
        handleCheck();
      } else {
        handleNext();
      }
    }
  };

  // Calcular progresso simples (ex: 1/10)
  const progressText = `${currentIndex + 1} / ${VERBS.length}`;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4 font-sans text-slate-900">
      
      {/* Header Minimalista */}
      <header className="mb-8 flex items-center gap-3 text-slate-700">
        <BookOpen className="w-6 h-6 text-blue-600" />
        <h1 className="text-xl font-bold tracking-tight">Treino de Verbos</h1>
      </header>

      {/* Cartão Principal */}
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Cabeçalho do Verbo */}
        <div className="bg-blue-600 p-8 text-center text-white">
          <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">
            Presente Indicativo
          </div>
          <h2 className="text-4xl font-bold mb-2 capitalize">{currentVerb.infinitive}</h2>
          <p className="text-blue-100 text-lg">{currentVerb.translation}</p>
        </div>

        {/* Área de Exercício */}
        <div className="p-6 md:p-8">
          <div className="space-y-2">
            {pronounKeys.map((key, index) => (
              <ConjugationRow
                key={key}
                pronounLabel={PRONOUN_LABELS[key]}
                value={inputs[key]}
                onChange={(val) => handleInputChange(key, val)}
                correctValue={currentVerb.present[key]}
                isSubmitted={status === 'checked'}
                inputRef={index === 0 ? firstInputRef : undefined}
                onEnter={handleKeyDown}
                // Na versão simples, se errou, mostra a resposta correta como feedback
                feedback={status === 'checked' && inputs[key].toLowerCase().trim() !== currentVerb.present[key].toLowerCase() ? `Correto: ${currentVerb.present[key]}` : undefined}
              />
            ))}
          </div>

          {/* Botões de Ação */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            {status === 'editing' ? (
              <button
                onClick={handleCheck}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <CheckCircle2 className="w-6 h-6" />
                Verificar
              </button>
            ) : (
              <button
                ref={nextButtonRef}
                onClick={handleNext}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {currentIndex < VERBS.length - 1 ? 'Próximo Verbo' : 'Reiniciar Lista'}
                {currentIndex < VERBS.length - 1 ? <ArrowRight className="w-6 h-6" /> : <RotateCcw className="w-6 h-6"/>}
              </button>
            )}
          </div>
        </div>

        {/* Rodapé do Card */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 text-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Verbo {progressText}
          </span>
        </div>
      </main>

      <footer className="mt-12 text-slate-400 text-sm">
        Simples e focado.
      </footer>
    </div>
  );
};

export default App;
