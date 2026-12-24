import {
  DropletOff,
  Gauge,
  Wrench,
  FlaskConical,
  Waves,
} from 'lucide-react';

export function ProblemIcon({ type, className = 'w-11 h-11', strokeWidth = 2.2 }) {
  switch (type) {
    case 'no_water':
      return <DropletOff className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'low_pressure':
      return <Gauge className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'leakage':
      return <Wrench className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'dirty_water':
      return <FlaskConical className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'standing_water':
      return <Waves className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <DropletOff className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
