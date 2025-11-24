import { MapPin, Bed, Maximize2, DollarSign, RotateCcw, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import FilterPopover from './FilterPopover';

interface FilterBarProps {
  filters: {
    operationType: string;
    zone: string;
    bedrooms: number | null;
    squareMeters: number | null;
    priceRange: number[];
  };
  onFilterChange: (filters: any) => void;
  onClearFilters: () => void;
  matchCount?: number;
}

export default function FilterBar({
  filters,
  onFilterChange,
  onClearFilters,
  matchCount = 18,
}: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);

  const zones = ['Zona 10', 'Zona 14', 'Zona 15', 'Zona 16', 'Carretera a El Salvador', 'Antigua Guatemala'];
  const bedroomOptions = [1, 2, 3, 4, 5, '6+'];
  const meterOptions = [50, 100, 150, 200, 300, 400, 500, '600+'];
  const priceRanges = ['Q2,000-5,000', 'Q5,000-10,000', 'Q10,000-20,000', '$500K-1M', '$1M-2M', '$2M+'];

  const handleOperationChange = (type: string) => {
    onFilterChange({ ...filters, operationType: type });
  };

  const handleZoneSelect = (zone: string) => {
    onFilterChange({ ...filters, zone });
    setOpenDropdown(null);
  };

  const handleBedroomSelect = (bd: string | number) => {
    const value = bd === '6+' ? 6 : bd;
    onFilterChange({ ...filters, bedrooms: value as number });
    setOpenDropdown(null);
  };

  const handleMeterSelect = (meter: string | number) => {
    const value = meter === '600+' ? 600 : meter;
    onFilterChange({ ...filters, squareMeters: value as number });
    setOpenDropdown(null);
  };

  const handleClearClick = () => {
    onClearFilters();
    setOpenDropdown(null);
  };

  const Chip = ({
    icon: Icon,
    label,
    value,
    id,
    onClick,
  }: {
    icon: React.ReactNode;
    label: string;
    value: string | number | null;
    id: string;
    onClick: () => void;
  }) => {
    const isActive = !!value;
    const isHovered = hoveredChip === id;

    return (
      <div className="relative">
        <button
          onClick={onClick}
          onMouseEnter={() => setHoveredChip(id)}
          onMouseLeave={() => setHoveredChip(null)}
          className={`flex items-center gap-2 px-3 py-2 rounded-full border transition-all duration-200 text-xs font-medium whitespace-nowrap h-9 ${
            isActive
              ? 'bg-greenTrust/8 border-goldPrime'
              : 'bg-white border-lightBorder hover:border-goldPrime'
          } ${isHovered && isActive ? 'animate-glow-pulse' : ''}`}
        >
          <span className={isActive ? 'text-goldPrime' : 'text-slateGray'}>{Icon}</span>
          <span className={isActive ? 'font-semibold text-deepGraphite' : 'text-slateGray'}>
            {value ? (
              <span className="flex items-center gap-1">
                <span className="text-goldPrime">•</span>
                {value}
              </span>
            ) : (
              label
            )}
          </span>
          <ChevronDown
            className={`w-3 h-3 transition-transform duration-200 ${
              openDropdown === id ? 'rotate-180' : ''
            } ${isActive ? 'text-goldPrime' : 'text-slateGray'}`}
            strokeWidth={2.5}
          />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-lightBorder shadow-soft p-4 space-y-4">
        <div className="h-10 flex items-center gap-3">
          <div className="flex items-center bg-warmSand rounded-full p-1 border border-lightBorder h-9 min-w-fit">
            {['renta', 'venta'].map((type) => (
              <button
                key={type}
                onClick={() => handleOperationChange(type)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 whitespace-nowrap ${
                  filters.operationType === type
                    ? 'bg-greenTrust text-white shadow-light scale-105'
                    : 'bg-transparent text-slateGray hover:text-deepGraphite'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <div className="relative">
              <Chip
                icon={<MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />}
                label="Ubicación"
                value={filters.zone}
                id="zone"
                onClick={() => setOpenDropdown(openDropdown === 'zone' ? null : 'zone')}
              />
              {openDropdown === 'zone' && (
                <FilterPopover
                  isOpen={true}
                  options={zones}
                  onSelect={handleZoneSelect}
                  position="left"
                />
              )}
            </div>

            <div className="relative">
              <Chip
                icon={<Bed className="w-3.5 h-3.5" strokeWidth={1.5} />}
                label="Habitaciones"
                value={filters.bedrooms ? `${filters.bedrooms}+` : null}
                id="bedrooms"
                onClick={() => setOpenDropdown(openDropdown === 'bedrooms' ? null : 'bedrooms')}
              />
              {openDropdown === 'bedrooms' && (
                <FilterPopover
                  isOpen={true}
                  options={bedroomOptions}
                  onSelect={handleBedroomSelect}
                />
              )}
            </div>

            <div className="relative">
              <Chip
                icon={<Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />}
                label="Metraje"
                value={filters.squareMeters ? `${filters.squareMeters} m²` : null}
                id="meters"
                onClick={() => setOpenDropdown(openDropdown === 'meters' ? null : 'meters')}
              />
              {openDropdown === 'meters' && (
                <FilterPopover
                  isOpen={true}
                  options={meterOptions}
                  onSelect={handleMeterSelect}
                />
              )}
            </div>

            <div className="relative">
              <Chip
                icon={<DollarSign className="w-3.5 h-3.5" strokeWidth={1.5} />}
                label="Precio"
                value={null}
                id="price"
                onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
              />
              {openDropdown === 'price' && (
                <FilterPopover
                  isOpen={true}
                  options={priceRanges}
                  onSelect={() => setOpenDropdown(null)}
                  position="right"
                />
              )}
            </div>
          </div>

          <button
            onClick={handleClearClick}
            className="h-9 px-3 rounded-full border border-greenTrust/30 bg-transparent hover:bg-greenTrust/5 text-greenTrust text-xs font-medium flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap hover:border-greenTrust hover:shadow-light"
          >
            <RotateCcw className="w-3 h-3" />
            Limpiar
          </button>
        </div>

        <div className="flex items-center justify-between text-xs text-slateGray pt-2 border-t border-lightBorder">
          <span className="font-medium">
            <span className="text-goldPrime font-semibold">{matchCount}</span> propiedades disponibles
          </span>
          <div className="flex items-center gap-1.5">
            {['verified', 'hot'].map((badge) => (
              <span
                key={badge}
                className="px-2 py-1 rounded-full bg-greenTrust/8 text-greenTrust text-[10px] font-semibold uppercase tracking-wide"
              >
                {badge === 'verified' ? '✓ Verificadas' : '🔥 Trending'}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
