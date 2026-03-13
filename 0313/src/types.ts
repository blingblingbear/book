export type Language = 'zh' | 'en';

export interface NewsItem {
  title: string;
  summary: string;
  url: string;
}

export interface Almanac {
  lunarDate: string;
  suit: string[];
  avoid: string[];
  suggestion: string;
}

export interface MorningReport {
  date: string;
  almanac: Almanac;
  aiNews: NewsItem[];
  businessNews: NewsItem[];
  funFacts: NewsItem[];
  gossip: NewsItem[];
}

export interface AppSettings {
  language: Language;
  push_time: string;
  push_enabled: boolean;
}
