import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { PayrollSource } from '../data/hrData';
import { AnimatedNumber } from './AnimatedNumber';

interface RevenueDistributionProps {
  sources: PayrollSource[];
  onExpand: () => void;
  expanded?: boolean;
}

export function RevenueDistribution({
  sources,
  onExpand,
  expanded = false,
}: RevenueDistributionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const total = sources.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-[#161529]">
          Distribuição da folha
        </h2>
        {!expanded && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={onExpand}
            aria-label="Expandir distribuição da folha"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#7C7B8C] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.9} />
          </motion.button>
        )}
      </div>

      {expanded && (
        <div className="mb-5">
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#F1F2F6] gap-0.5">
            {sources.map((src, idx) => (
              <motion.div
                key={src.id}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: `${Math.max(4, (src.amount / total) * 100)}%`,
                  backgroundColor: src.color,
                  transformOrigin: 'left',
                }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>
          <p className="mt-2.5 text-[12.5px] text-[#7D7C8E] tnum">
            Folha consolidada em {sources.length} centros:{' '}
            <span className="font-semibold text-[#161529]">R$ {total.toLocaleString('pt-BR')}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {sources.map((src, idx) => {
          const isHovered = hoveredId === src.id;
          return (
            <motion.div
              key={src.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => setHoveredId(src.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[12px] bg-[#F7F8FA] px-3.5 py-3.5 transition-colors hover:bg-[#F1F1F7]"
            >
              <motion.div
                initial={false}
                animate={{
                  scaleX: isHovered ? src.percent / 100 : 0,
                  opacity: isHovered ? 0.12 : 0,
                }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                style={{ backgroundColor: src.color, transformOrigin: 'left' }}
                className="pointer-events-none absolute inset-0"
              />

              <div className="relative z-10 flex min-w-0 items-center gap-2.5">
                <span
                  className="h-4 w-[3px] shrink-0 rounded-full"
                  style={{ backgroundColor: src.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-[13.5px] font-medium text-[#2A293C]">
                  {src.name}
                  <span className="ml-1.5 text-[12.5px] font-normal text-[#7B7A8B] tnum">
                    ({src.percent}%)
                  </span>
                </span>
              </div>

              <span className="relative z-10 shrink-0 text-[14.5px] font-bold text-[#161529] tnum">
                <AnimatedNumber value={src.amount} format="brl_whole" />
              </span>
            </motion.div>
          );
        })}
      </div>

      {expanded && (
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-[#EFEFF5] pt-4">
          {sources.map((src) => (
            <div key={src.id} className="text-[12.5px]">
              <span className="text-[#7D7C8E]">{src.name}</span>
              <p
                className={`mt-0.5 font-semibold tnum ${
                  src.delta.startsWith('-') ? 'text-[#E06B47]' : 'text-[#22A861]'
                }`}
              >
                {src.delta} vs período anterior
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
