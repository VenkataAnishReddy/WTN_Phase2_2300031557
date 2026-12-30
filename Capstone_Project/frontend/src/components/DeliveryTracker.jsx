import React from 'react';
import { Check, ClipboardList, PackageCheck, Truck, MapPin, Home } from 'lucide-react';
import { DELIVERY_STAGES, STAGE_LABELS } from '../data/demoData';

const STAGE_ICONS = {
  ORDER_PLACED: ClipboardList,
  CONFIRMED: Check,
  PACKED: PackageCheck,
  SHIPPED: Truck,
  OUT_FOR_DELIVERY: MapPin,
  DELIVERED: Home,
};

export default function DeliveryTracker({ currentStage }) {
  const currentIndex = Math.max(0, DELIVERY_STAGES.indexOf(currentStage));

  return (
    <div className="tracker-steps">
      {DELIVERY_STAGES.map((stage, idx) => {
        const Icon = STAGE_ICONS[stage];
        const isDone = idx < currentIndex || (idx === DELIVERY_STAGES.length - 1 && currentIndex === idx);
        const isCurrent = idx === currentIndex && idx !== DELIVERY_STAGES.length - 1;
        return (
          <div key={stage} className={`tracker-step ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}>
            <div className="tracker-circle">
              <Icon size={20} />
            </div>
            <span className="tracker-label">{STAGE_LABELS[stage]}</span>
          </div>
        );
      })}
    </div>
  );
}
