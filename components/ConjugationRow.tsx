
import React from 'react';
import { Check, X } from 'lucide-react';

interface ConjugationRowProps {
  pronounLabel: string;
  value: string;
  onChange: (value: string) => void;
  correctValue: string;
  isSubmitted: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
  feedback?: string;
  onEnter?: (e: React.KeyboardEvent) => void;
}

const ConjugationRow: React.FC<ConjugationRowProps> = ({
  pronounLabel,
  value,
  onChange,
  correctValue,
  isSubmitted,
  inputRef,
  feedback,
  onEnter
}) => {
  const isCorrect = value.trim().toLowerCase() === correctValue.toLowerCase();
  
  // Estilos dinâmicos
  let inputBorderClass = "border-slate-300 focus:border-blue-500 focus:ring-blue-500";
  
  if (isSubmitted) {
    if (isCorrect) {
      inputBorderClass = "border-green-500 bg-green-50 text-green-900";
    } else {
      inputBorderClass = "border-red-500 bg-red-50 text-red-900";
    }
  }

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between gap-3 md:gap-4">
        {/* Pronome */}
        <label className="w-16 font-semibold text-slate-500 text-base shrink-0">
          {pronounLabel}
        </label>
        
        <div className="relative flex-1 flex flex-col">
          <div className="relative w-full flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={onEnter}
              readOnly={isSubmitted}
              autoComplete="off"
              className={`w-full rounded-xl border-2 p-3 text-lg outline-none transition-colors ${inputBorderClass}`}
              placeholder="..."
            />
            
            {/* Ícones de resultado */}
            {isSubmitted && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                {isCorrect ? (
                  <Check className="h-6 w-6 text-green-600" />
                ) : (
                  <X className="h-6 w-6 text-red-600" />
                )}
              </div>
            )}
          </div>
          
          {/* Feedback da resposta correta (só aparece se errou) */}
          {isSubmitted && !isCorrect && feedback && (
            <div className="mt-1 text-sm font-bold text-red-600 animate-in fade-in slide-in-from-top-1">
               {feedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConjugationRow;
