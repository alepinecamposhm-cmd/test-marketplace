import { Heart, Bed, Bath, Maximize2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Property {
  id: string;
  title: string;
  price: number;
  priceType: string;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  address: string;
  zone: string;
  propertyType: string;
  operationType: string;
  images: string[];
  status: string;
  verified: boolean;
  agency: string;
}

interface PropertyCardProps {
  property: Property;
  delay: number;
}

export default function PropertyCard({ property, delay }: PropertyCardProps) {
  const [liked, setLiked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  const formatPrice = (price: number, type: string) => {
    if (type === 'renta') {
      return `Q${price.toLocaleString()} / mes`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div
      className={`bg-white rounded-xl border border-lightBorder shadow-medium overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-goldPrime group ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative h-[200px] overflow-hidden">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent" />

        {property.status === 'available' && (
          <div className="absolute top-3 left-3">
            <span className="inline-block px-3 py-1 bg-greenTrust text-white text-[11px] font-semibold rounded-full">
              Disponible ahora
            </span>
          </div>
        )}

        <button
          onClick={handleLike}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:scale-110 ${
            liked ? 'scale-110' : ''
          }`}
        >
          <Heart
            className={`w-[18px] h-[18px] transition-all duration-200 ${
              liked ? 'fill-goldPrime text-goldPrime' : 'text-slateGray'
            }`}
            strokeWidth={1.5}
          />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {property.images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                index === currentImageIndex ? 'bg-white w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <div className="text-[20px] font-bold text-deepGraphite mb-1">
            {formatPrice(property.price, property.operationType)}
          </div>
          <div className="flex items-center gap-3 text-[13px] font-medium text-slateGray">
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4" strokeWidth={1.5} />
              {property.bedrooms} bd
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4" strokeWidth={1.5} />
              {property.bathrooms} ba
            </span>
            <span className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
              {property.squareMeters} m²
            </span>
          </div>
        </div>

        <div className="mb-2 flex items-center gap-2">
          <span className="text-[12px] font-medium text-slateGray uppercase tracking-wide">
            {property.propertyType}
          </span>
          {property.verified && (
            <span className="inline-block px-2 py-0.5 border border-goldPrime text-goldPrime text-[10px] font-semibold rounded-full">
              Verificada
            </span>
          )}
        </div>

        <div className="text-[13px] text-slateGray mb-3 line-clamp-2">
          {property.address}
        </div>

        <div className="pt-3 border-t border-lightBorder">
          <div className="text-[11px] font-medium text-slateGray">
            Listado por: {property.agency}
          </div>
        </div>
      </div>
    </div>
  );
}
