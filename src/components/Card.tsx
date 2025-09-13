import React from 'react';

interface FoodCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  size: string;
  lifeStage: string;
  breeds: string[];
  isTopPick?: boolean;
  rating?: number;
}

export function FoodCard({ 
  name, 
  description, 
  image, 
  price, 
  size,
  lifeStage,
  breeds,
  isTopPick = false,
  rating
}: FoodCardProps) {
  return (
    <article className="bg-white rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100">
      <div className="flex flex-col h-full">
        {/* Header with Top Pick badge */}
        <div className="relative mb-4">
          {isTopPick && (
            <div className="absolute -top-2 -right-2 z-10 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              ⭐ Top Pick
            </div>
          )}
          
          {/* Image placeholder with improved aspect ratio */}
          <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <svg className="w-16 h-16 text-primary-500 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
              </svg>
              <p className="text-primary-600 font-medium text-sm">Food Image</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Title and Rating */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-gray-800 leading-tight mb-2">
              {name}
            </h3>
            {rating && (
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-600 ml-1">({rating}/5)</span>
              </div>
            )}
          </div>
          
          {/* Description */}
          <p className="text-gray-600 text-base mb-4 leading-relaxed flex-1">
            {description}
          </p>

          {/* Tags with improved spacing */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
              {lifeStage}
            </span>
            {breeds.slice(0, 2).map((breed) => (
              <span key={breed} className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-medium">
                {breed}
              </span>
            ))}
            {breeds.length > 2 && (
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                +{breeds.length - 2} more
              </span>
            )}
          </div>

          {/* Price and availability section */}
          <div className="border-t-2 border-gray-100 pt-4 mt-auto">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold text-primary-600">{price}</p>
                <p className="text-gray-500 text-sm">{size}</p>
              </div>
              <div className="text-right">
                <p className="text-green-600 font-semibold text-base">✓ In Stock</p>
                <p className="text-gray-500 text-xs">Free Shipping</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
} 