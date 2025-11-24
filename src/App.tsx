import { useState } from 'react';
import FilterBar from './components/FilterBar';
import PropertyGrid from './components/PropertyGrid';

function App() {
  const [filters, setFilters] = useState({
    operationType: 'renta',
    zone: '',
    bedrooms: null,
    squareMeters: null,
    priceRange: [0, 10000000]
  });

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      operationType: 'renta',
      zone: '',
      bedrooms: null,
      squareMeters: null,
      priceRange: [0, 10000000]
    });
  };

  return (
    <div className="min-h-screen bg-warmSand">
      <div className="max-w-[1360px] mx-auto px-10 py-8 md:px-4">
        <header className="mb-8">
          <h1 className="text-[32px] font-bold text-deepGraphite mb-2">
            Explora Propiedades Premium
          </h1>
          <p className="text-slateGray text-[15px]">
            Encuentra tu próximo hogar en las mejores ubicaciones de Guatemala
          </p>
        </header>

        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <PropertyGrid filters={filters} />
      </div>
    </div>
  );
}

export default App;
