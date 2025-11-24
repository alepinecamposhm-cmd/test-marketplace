import PropertyCard from './PropertyCard';
import SmartSuggestions from './SmartSuggestions';
import { properties } from '../data/properties';

interface PropertyGridProps {
  filters: {
    operationType: string;
    zone: string;
    bedrooms: number | null;
    squareMeters: number | null;
    priceRange: number[];
  };
}

export default function PropertyGrid({ filters }: PropertyGridProps) {
  const filteredProperties = properties.filter((property) => {
    if (property.operationType !== filters.operationType) return false;
    if (filters.zone && property.zone !== filters.zone) return false;
    if (filters.bedrooms && property.bedrooms !== filters.bedrooms) return false;
    if (filters.squareMeters && property.squareMeters < filters.squareMeters) return false;
    return true;
  });

  const handleSuggestionClick = (suggestion: string) => {
    console.log('Suggestion clicked:', suggestion);
  };

  return (
    <div className="mt-8">
      <SmartSuggestions
        matchCount={filteredProperties.length}
        onSuggestionClick={handleSuggestionClick}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property, index) => (
          <PropertyCard key={property.id} property={property} delay={index * 40} />
        ))}
      </div>
    </div>
  );
}
