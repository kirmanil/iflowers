
import React from 'react';
import { FEATURES } from '../constants';
import { FreshIcon, DeliveryIcon, GiftIcon, CardIcon } from './Icons';

const Features: React.FC = () => {
  const getIcon = (type: string) => {
    const iconClass = "w-6 h-6 md:w-8 md:h-8 text-[#8A2BE2] mb-4 md:mb-6";
    switch (type) {
      case 'Fresh': return <FreshIcon className={iconClass} />;
      case 'Delivery': return <DeliveryIcon className={iconClass} />;
      case 'Gift': return <GiftIcon className={iconClass} />;
      case 'Card': return <CardIcon className={iconClass} />;
      default: return null;
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
      {FEATURES.map((feature) => (
        <div key={feature.id} className="text-center group p-2">
          <div className="flex justify-center transition-transform duration-300 group-hover:-translate-y-1">
            {getIcon(feature.icon)}
          </div>
          <h3 className="text-sm md:text-lg font-normal mb-1 md:mb-3">{feature.title}</h3>
          <p className="text-[10px] md:text-sm text-black/50 leading-relaxed font-light">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Features;
