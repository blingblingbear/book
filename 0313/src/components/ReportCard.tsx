import React from 'react';
import { NewsItem } from '../types';
import { ExternalLink } from 'lucide-react';

interface ReportCardProps {
  title: string;
  items: NewsItem[];
  icon: React.ReactNode;
  readMoreText: string;
}

export const ReportCard: React.FC<ReportCardProps> = ({ title, items, icon, readMoreText }) => {
  return (
    <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
          {icon}
        </div>
        <h3 className="font-bold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-6">
        {items.map((item, idx) => (
          <div key={idx} className="group">
            <h4 className="font-semibold text-gray-900 mb-1 leading-snug group-hover:text-emerald-600 transition-colors">
              {item.title}
            </h4>
            <p className="text-sm text-gray-600 mb-2 leading-relaxed">
              {item.summary}
            </p>
            <a 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:underline"
            >
              {readMoreText} <ExternalLink size={12} />
            </a>
            {idx < items.length - 1 && <div className="mt-4 border-b border-gray-50" />}
          </div>
        ))}
      </div>
    </div>
  );
};
