import { Sparkles } from 'lucide-react';

interface SmartSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void;
  matchCount: number;
}

export default function SmartSuggestions({ onSuggestionClick, matchCount }: SmartSuggestionsProps) {
  const suggestions = [
    'Vistas amplias',
    'Jardines privados',
    'Cocinas modernas',
    'Pet-friendly',
    'Espacios premium',
    'Piscina',
  ];

  return (
    <div className="mt-6 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-goldPrime" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-deepGraphite">Explorar más</span>
        {matchCount > 0 && (
          <span className="ml-auto text-xs font-medium text-greenTrust bg-greenTrust/10 px-2 py-1 rounded-full">
            {matchCount} propiedades
          </span>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSuggestionClick(suggestion)}
            className="px-4 py-2 rounded-full border border-lightBorder text-xs font-medium text-deepGraphite bg-white hover:border-goldPrime hover:bg-warmSand transition-all duration-200 whitespace-nowrap animate-fade-pop hover:shadow-light"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
