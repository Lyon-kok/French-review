import React from 'react';

const FRENCH_CHARS = [
  'é',
  'è',
  'ê',
  'ë',
  'à',
  'â',
  'ç',
  'ù',
  'û',
  'ô',
  'î',
  'ï',
  'œ',
  '’',
  'É',
  'À',
  'Ç',
];

interface AccentKeyboardProps {
  onInsert: (char: string) => void;
  compact?: boolean;
}

export const AccentKeyboard: React.FC<AccentKeyboardProps> = ({
  onInsert,
  compact = false,
}) => {
  return (
    <div
      className={`flex flex-wrap items-center gap-1 ${
        compact ? 'mt-1.5' : 'mt-2 p-2 rounded-xl bg-slate-50 border border-[#E6EAF2]'
      }`}
    >
      <span className="text-[11px] text-slate-500 mr-1 select-none">
        法语重音快捷栏：
      </span>
      {FRENCH_CHARS.map((ch) => (
        <button
          key={ch}
          type="button"
          onMouseDown={(e) => {
            // keep focus in current input element
            e.preventDefault();
            onInsert(ch);
          }}
          className="px-2 py-0.5 min-w-[26px] text-xs font-french font-semibold rounded-md bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer shadow-2xs"
          title={`插入字符 ${ch}`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
};
