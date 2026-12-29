import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { EmployeeStat } from '../data/hrData';
import { FlameBadgeIcon } from './CareOpsIcons';
import { AnimatedNumber } from './AnimatedNumber';

interface DoctorsPerformanceProps {
  employees: EmployeeStat[];
  hiredCount: number;
  goalPercent: string;
  timeframeLabel: string;
  onViewAll: () => void;
  onViewAnalytics: () => void;
  onSelectEmployee: (emp: EmployeeStat) => void;
}

export function DoctorsPerformance({
  employees,
  hiredCount,
  goalPercent,
  timeframeLabel,
  onViewAll,
  onViewAnalytics,
  onSelectEmployee,
}: DoctorsPerformanceProps) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(employees.length / pageSize) - 1);

  const visibleEmployees = employees.slice(page * pageSize, page * pageSize + pageSize);

  const handlePrev = () => {
    if (page === 0) return;
    setDirection(-1);
    setPage((p) => Math.max(0, p - 1));
  };

  const handleNext = () => {
    if (page >= maxPage) return;
    setDirection(1);
    setPage((p) => Math.min(maxPage, p + 1));
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-[#161529]">
            Destaques da equipe
          </h2>
          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              disabled={page === 0}
              aria-label="Página anterior"
              className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#59586B] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.9} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              disabled={page >= maxPage}
              aria-label="Próxima página"
              className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#ECECF2] bg-white text-[#59586B] transition-colors hover:border-[#D6D5E4] hover:text-[#161529] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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

        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              initial={{ opacity: 0, x: direction * 22 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -22 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {visibleEmployees.map((emp) => (
                <motion.button
                  key={emp.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelectEmployee(emp)}
                  className="group flex w-full flex-col rounded-[16px] border border-[#EFEFF5] bg-white p-4 text-left transition-colors hover:border-[#DBD7F7] hover:shadow-[0_10px_28px_rgba(109,88,242,0.06)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
                >
                  {/* Profile header with bottom border separator */}
                  <div className="flex w-full items-center gap-3 min-w-0 border-b border-[#EFEFF5] pb-3.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] text-[13px] font-bold text-[#161529] ring-1 ring-black/5"
                      style={{ backgroundColor: emp.avatarBg }}
                    >
                      {emp.avatar ? (
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span>{emp.initials}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold leading-tight text-[#161529]">
                        {emp.displayName ?? emp.name}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-[#7D7C8E]">{emp.role}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-3.5 w-full space-y-2.5 text-[12.5px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#6E6D7F]">Entrevistas</span>
                      <span className="font-semibold text-[#161529] tnum">
                        <AnimatedNumber value={emp.interviews} format="integer" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#6E6D7F]">Engajamento</span>
                      <span className="font-semibold text-[#161529] tnum">
                        {emp.engagement}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#6E6D7F]">Avaliação</span>
                      <span className="flex items-center gap-1 font-semibold text-[#161529] tnum">
                        <Star className="h-3.5 w-3.5 fill-[#F5C518] text-[#F5C518]" />
                        {emp.rating.toFixed(1).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lavender Summary Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#E4E0F8] bg-[#F4F3FE] px-4 py-3.5"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E8E4FC]">
            <FlameBadgeIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold text-[#1E1D31]">
              RH fechou{' '}
              <span className="tnum">
                <AnimatedNumber value={hiredCount} format="integer" />
              </span>{' '}
              vagas {timeframeLabel.toLowerCase()}
            </p>
            <p className="text-[12px] text-[#7D7B91] tnum">
              {goalPercent} da meta trimestral concluída
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAnalytics}
          className="group flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#6452DC] transition-colors hover:text-[#4D3AC4] whitespace-nowrap cursor-pointer focus:outline-none"
        >
          <span>Ver análises completas</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  );
}
