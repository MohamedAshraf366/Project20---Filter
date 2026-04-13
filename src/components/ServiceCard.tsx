import React from 'react';
import type { Service } from '../types/service.types';

interface ServiceCardProps {
  service: Service;
  onSelect?: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  const formatPrice = (price: number): string => {
    return price.toLocaleString('ar-EG') + ' $';
  };

  const getTypeLabel = (type: string): string => {
    const labels = {
      design: 'تصميم',
      development: 'تطوير',
      marketing: 'تسويق'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getTypeStyles = (type: string): string => {
    const styles = {
      design: 'bg-purple-100 text-purple-800',
      development: 'bg-blue-100 text-blue-800',
      marketing: 'bg-green-100 text-green-800'
    };
    return styles[type as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <article 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
      onClick={() => onSelect?.(service)}
    >
      <div className="p-6">
        {/* Icon & Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
            {service.icon}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeStyles(service.type)}`}>
            {getTypeLabel(service.type)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">
          {service.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-2xl font-bold text-blue-600">
            {formatPrice(service.price)}
          </span>
          <button 
            className="px-4 py-2 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg transition-colors text-sm font-medium"
            aria-label={`اختيار خدمة ${service.title}`}
          >
            اختر الخدمة
          </button>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;