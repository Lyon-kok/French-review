import React, { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isSpeechSupported, speakFrench, stopSpeaking } from '../../utils/tts';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
  size?: 'sm' | 'md';
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  rate = 0.95,
  label,
  size = 'sm',
}) => {
  const [speaking, setSpeaking] = useState(false);
  const supported = isSpeechSupported();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!supported) {
      alert('当前浏览器不支持 Web Speech API 语音朗读（建议使用 Edge 或 Chrome）。');
      return;
    }
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speakFrench(text, {
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={supported ? '朗读法语（fr-FR）' : '浏览器不支持语音合成'}
      className={`inline-flex items-center gap-1.5 rounded-lg border transition-colors cursor-pointer ${
        size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
      } ${
        speaking
          ? 'bg-blue-600 text-white border-blue-600'
          : 'bg-white text-slate-600 border-[#E6EAF2] hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/50'
      }`}
    >
      {speaking ? (
        <Square className="w-3.5 h-3.5 fill-current" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      {label && <span>{label}</span>}
    </button>
  );
};
