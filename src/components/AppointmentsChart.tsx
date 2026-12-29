import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { RecruitmentDay } from '../data/hrData';

interface AppointmentsChartProps {
  data: RecruitmentDay[];
  onExpand: () => void;
  expanded?: boolean;
}

const Y_TICKS = [200, 150, 100, 50];
const MAX_SCALE = 212;

export function AppointmentsChart({
  data,
  onExpand,
  expanded = false,
}: AppointmentsChartProps) {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h2 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-[#161529]">
          Fluxo de entrevistas
        </h2>
        {!expanded && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={onExpand}
            aria-label="Expandir gráfico de entrevistas"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#7C7B8C] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.9} />
          </motion.button>
        )}
      </div>

      <div className={`relative flex flex-1 gap-4 ${expanded ? 'min-h-[320px]' : 'min-h-[250px]'}`}>
        <div className="flex w-7 shrink-0 flex-col justify-between pb-8 pt-2 text-left text-[12px] font-medium text-[#6B6A7D] tnum">
          {Y_TICKS.map((tick) => (
            <span key={tick} className="leading-none">
              {tick}
            </span>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-6 gap-2.5 sm:gap-4 items-stretch">
          {data.map((item, idx) => {
            const pct = Math.min(100, Math.max(12, (item.count / MAX_SCALE) * 100));
            const isHovered = hoveredDay === item.day;
            const fillColor = item.highlight ? '#B6AAFA' : '#E5E1FB';
            const fillHover = item.highlight ? '#9D8EF7' : '#D3CBFB';

            return (
              <div
                key={item.day}
                onMouseEnter={() => setHoveredDay(item.day)}
                onMouseLeave={() => setHoveredDay(null)}
                className="relative flex flex-col items-center group"
              >
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.94 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute -top-2 z-20 -translate-y-full whitespace-nowrap rounded-xl border border-[#E9E7F4] bg-[#161529] px-3 py-2 text-white shadow-[0_12px_28px_rgba(22,21,41,0.18)]"
                    >
                      <p className="text-[12px] font-semibold tnum">
                        {item.count} <span className="font-normal text-[#C2C0D6]">entrevistas</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#A9A6C4] tnum">
                        {item.scheduled} agendadas · {item.screenings} triagens
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`relative flex w-full max-w-[74px] flex-1 items-end overflow-hidden rounded-[22px] hatch-track transition-transform duration-200 ${
                    isHovered ? 'scale-[1.03]' : ''
                  }`}
                >
                  <motion.div
                    initial={{ height: 0, opacity: 0.5 }}
                    animate={{
                      height: `${pct}%`,
                      opacity: 1,
                      backgroundColor: isHovered ? fillHover : fillColor,
                    }}
                    transition={{
                      height: {
                        type: 'spring',
                        stiffness: 180,
                        damping: 22,
                        mass: 0.8,
                        delay: idx * 0.055,
                      },
                      opacity: { duration: 0.3, delay: idx * 0.05 },
                      backgroundColor: { duration: 0.18 },
                    }}
                    className="w-full rounded-[22px]"
                  />
                </div>

                <span
                  className={`mt-3 text-[12.5px] font-medium transition-colors ${
                    isHovered ? 'text-[#161529]' : 'text-[#6B6A7D]'
                  }`}
                >
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {expanded && (
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#EFEFF5] pt-5">
          <div>
            <p className="text-[12px] text-[#8C8B9B]">Dia de pico</p>
            <p className="mt-0.5 text-[16px] font-bold text-[#161529] tnum">
              {data.reduce((a, b) => (b.count > a.count ? b : a), data[0]).day} ·{' '}
              {Math.max(...data.map((d) => d.count))} etapas
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[#8C8B9B]">Total no período</p>
            <p className="mt-0.5 text-[16px] font-bold text-[#161529] tnum">
              {data.reduce((acc, d) => acc + d.count, 0).toLocaleString('pt-BR')}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[#8C8B9B]">Capacidade média</p>
            <p className="mt-0.5 text-[16px] font-bold text-[#34B36A] tnum">
              {Math.round(
                (data.reduce((acc, d) => acc + d.count / d.capacity, 0) / data.length) * 100
              )}
              %
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
