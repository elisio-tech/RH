import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  format?: 'brl_cents' | 'brl_whole' | 'integer' | 'percent_comma';
  duration?: number;
  centsClassName?: string;
}

export function AnimatedNumber({
  value,
  format = 'integer',
  duration = 0.75,
  centsClassName = 'text-[#9C9BA9] font-medium',
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });
    return () => controls.stop();
    // Intentionally exclude displayValue to interpolate smoothly from current frame
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (format === 'brl_cents') {
    const rounded = Math.round(displayValue);
    return (
      <span className="tnum">
        R$ {rounded.toLocaleString('pt-BR')}
        <span className={centsClassName}>,00</span>
      </span>
    );
  }

  if (format === 'brl_whole') {
    const rounded = Math.round(displayValue);
    return <span className="tnum">R$ {rounded.toLocaleString('pt-BR')}</span>;
  }

  if (format === 'percent_comma') {
    const formatted = displayValue.toFixed(1).replace('.', ',');
    return (
      <span className="tnum">
        {formatted}
        <span className={centsClassName}>%</span>
      </span>
    );
  }

  return <span className="tnum">{Math.round(displayValue).toLocaleString('pt-BR')}</span>;
}
