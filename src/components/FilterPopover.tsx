import { useEffect, useRef } from 'react';

interface FilterPopoverProps {
  isOpen: boolean;
  options: (string | number)[];
  onSelect: (value: string | number) => void;
  position?: 'left' | 'center' | 'right';
  label?: string;
}

export default function FilterPopover({
  isOpen,
  options,
  onSelect,
  position = 'center',
  label
}: FilterPopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const getPositionClass = () => {
    switch (position) {
      case 'left':
        return 'left-0';
      case 'right':
        return 'right-0';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  };

  return (
    <div
      ref={popoverRef}
      className={`absolute top-full mt-3 bg-white rounded-xl border border-lightBorder shadow-hover z-50 glass-effect ${getPositionClass()} animate-slide-bounce min-w-max`}
    >
      <div className="grid gap-2 p-3">
        {options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(option)}
            className="px-4 py-2.5 text-sm font-medium text-deepGraphite hover:bg-warmSand transition-all duration-150 rounded-lg hover:text-goldPrime text-left"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
