import React from 'react';
import ServiceCard from './ServiceCard';
import EmptyState from './EmptyState';
import type { Service } from '../types/service.types';

interface ServicesGridProps {
  services: Service[];
  onReset: () => void;
  onServiceSelect?: (service: Service) => void;
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ 
  services, 
  onReset, 
  onServiceSelect 
}) => {
  if (services.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onSelect={onServiceSelect}
        />
      ))}
    </div>
  );
};

export default ServicesGrid;