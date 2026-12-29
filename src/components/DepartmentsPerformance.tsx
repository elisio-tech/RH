import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Zap } from 'lucide-react';
import { DepartmentStat } from '../data/hrData';
import { DepartmentIcon } from './CareOpsIcons';
import { AnimatedNumber } from './AnimatedNumber';

interface DepartmentsPerformanceProps {
  departments: DepartmentStat[];
  onViewAll: () => void;
}

const TOTAL_TICKS = 42;

export function DepartmentsPerformance({
  departments,
  onViewAll,
}: DepartmentsPerformanceProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const dept = departments[index % departments.length];
  const filledTicks = Math.round((dept.progress / 100) * TOTAL_TICKS);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + departments.length) % departments.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % departments.length);
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-[#161529]">
          Desempenho dos departamentos
        </h2>
        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handlePrev}
            aria-label="Departamento anterior"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#59586B] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.9} />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleNext}
            aria-label="Próximo departamento"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#59586B] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.9} />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onViewAll}
            className="ml-0.5 h-8 rounded-[10px] border border-[#ECECF2] bg-white px-3 text-[12.5px] font-medium text-[#2F2E41] transition-colors hover:border-[#D6D5E4] hover:bg-[#FAFAFD] whitespace-nowrap cursor-pointer"
          >
            Ver todos
          </motion.button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[18px] border border-[#EFEFF5] bg-white p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#FAFAFC] ring-1 ring-[#F0F0F5]">
                  <DepartmentIcon type={dept.icon} />
                </div>
                <div>
                  <h3 className="font-display text-[15.5px] font-semibold text-[#161529]">
                    {dept.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-[10px] bg-[#F7F8FA] px-2.5 py-1.5 text-[12.5px]">
                  <Users className="h-3.5 w-3.5 text-[#908FA0]" strokeWidth={1.9} />
                  <span className="text-[#59586B]">Equipe</span>
                  <span className="font-semibold text-[#22A861] tnum">
                    <AnimatedNumber value={dept.headcount} format="integer" /> pessoas
                  </span>
                </div>

                <div className="flex items-center gap-1.5 rounded-[10px] bg-[#F7F8FA] px-2.5 py-1.5 text-[12.5px]">
                  <Zap className="h-3.5 w-3.5 text-[#908FA0]" strokeWidth={1.9} />
                  <span className="text-[#59586B]">Engajamento</span>
                  <span className="font-semibold text-[#6D58F2] tnum">{dept.engagement}%</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-[3px] sm:gap-[4px]">
                {Array.from({ length: TOTAL_TICKS }).map((_, idx) => {
                  const isFilled = idx < filledTicks;
                  return (
                    <motion.span
                      key={`${dept.id}-${idx}`}
                      initial={{ scaleY: 0.25, opacity: 0.35 }}
                      animate={{
                        scaleY: 1,
                        opacity: 1,
                        backgroundColor: isFilled ? '#34B36A' : '#ECEEF2',
                      }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.012,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-6 flex-1 rounded-full origin-bottom"
                    />
                  );
                })}
              </div>

              <div className="relative mt-2.5 flex items-center justify-between border-t border-[#F0F0F6] pt-2 text-[12px] tnum">
                <div className="flex flex-1 items-center justify-between border-r border-[#EFEFF5] pr-2">
                  <span className="text-[#8C8B9B]">0</span>
                  <span className="text-[#8C8B9B]">50</span>
                </div>
                <div className="flex flex-1 items-center justify-between pl-2">
                  <span className="font-semibold text-[#161529]">{dept.progress}%</span>
                  <span className="text-[#8C8B9B]">100</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
