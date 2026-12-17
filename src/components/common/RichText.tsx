import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders inline **bold** segments without raw markdown asterisks.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
