export interface Language {
  language: string;
  fluency: string;
}

const languages: Language[] = [
  { language: 'Azerbaijani', fluency: 'Native' },
  { language: 'Turkish', fluency: 'Native-level' },
  { language: 'English', fluency: 'C1' },
  { language: 'German', fluency: 'B2 (telc)' },
];

export default languages;
