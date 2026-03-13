import React from 'react';
import { Almanac } from '../types';
import { Calendar, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

interface AlmanacCardProps {
  almanac: Almanac;
  title: string;
  lunarText: string;
  suitText: string;
  avoidText: string;
  suggestionText: string;
}

export const AlmanacCard: React.FC<AlmanacCardProps> = ({ 
  almanac, 
  title, 
  lunarText, 
  suitText, 
  avoidText,
  suggestionText
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Calendar size={80} />
      </div>
      
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
          <Calendar size={20} />
        </div>
        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>

      <div className="mb-4">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{lunarText}</span>
        <p className="text-lg font-bold text-gray-800">{almanac.lunarDate}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-emerald-50/50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-2 text-emerald-700 font-bold text-sm">
            <CheckCircle2 size={16} />
            <span>{suitText}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {almanac.suit.map((s, i) => (
              <span key={i} className="text-xs text-emerald-800 bg-emerald-100/50 px-2 py-0.5 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-rose-50/50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-2 text-rose-700 font-bold text-sm">
            <XCircle size={16} />
            <span>{avoidText}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {almanac.avoid.map((a, i) => (
              <span key={i} className="text-xs text-rose-800 bg-rose-100/50 px-2 py-0.5 rounded-full">
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-50/50 rounded-xl p-3">
        <div className="flex items-center gap-1.5 mb-1 text-blue-700 font-bold text-sm">
          <Lightbulb size={16} />
          <span>{suggestionText}</span>
        </div>
        <p className="text-sm text-blue-800 leading-relaxed">
          {almanac.suggestion}
        </p>
      </div>
    </div>
  );
};
