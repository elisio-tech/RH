import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Search,
  Star,
} from 'lucide-react';
import {
  ASSET_ITEMS,
  DepartmentStat,
  EmployeeStat,
  HR_SCHEDULE_ITEMS,
  PAYROLL_ENTRIES,
  PayrollSource,
  RecruitmentDay,
} from '../data/hrData';
import { DepartmentIcon } from './CareOpsIcons';
import { AppointmentsChart } from './AppointmentsChart';
import { RevenueDistribution } from './RevenueDistribution';

export function EmployeesView({
  employees,
  onSelectEmployee,
}: {
  employees: EmployeeStat[];
  onSelectEmployee: (emp: EmployeeStat) => void;
}) {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('Todos');

  const departments = ['Todos', ...Array.from(new Set(employees.map((d) => d.department)))];

  const filtered = useMemo(() => {
    return employees.filter((d) => {
      const matchDept = deptFilter === 'Todos' || d.department === deptFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.role.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [employees, deptFilter, query]);

  return (
    <div className="px-5 py-6 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEFF5]">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#161529]">
            Colaboradores
          </h1>
          <p className="mt-1 text-[13.5px] text-[#7D7C8E]">
            {employees.length} pessoas em destaque · {employees.filter((d) => d.status === 'Ativo').length} ativos agora
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8B9B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar colaborador..."
              className="h-10 w-52 rounded-[12px] border border-[#ECECF2] bg-[#FAFAFD] pl-9 pr-3 text-[13.5px] text-[#161529] placeholder:text-[#9A99AA] focus:border-[#B6AAFA] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
          <div className="flex items-center gap-1 rounded-[12px] bg-[#F5F5FA] p-1">
            {departments.slice(0, 4).map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDeptFilter(dept)}
                className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  deptFilter === dept
                    ? 'bg-white text-[#161529] shadow-[0_1px_3px_rgba(22,21,41,0.06)]'
                    : 'text-[#6C6B7E] hover:text-[#161529]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((emp, idx) => (
          <motion.button
            key={emp.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -2 }}
            onClick={() => onSelectEmployee(emp)}
            className="flex flex-col rounded-[16px] border border-[#EFEFF5] bg-white p-4 text-left transition-colors hover:border-[#D9D4F8] cursor-pointer"
          >
            <div className="flex w-full items-center justify-between gap-3 border-b border-[#EFEFF5] pb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] text-[13.5px] font-bold text-[#161529]"
                  style={{ backgroundColor: emp.avatarBg }}
                >
                  {emp.avatar ? (
                    <img src={emp.avatar} alt={emp.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    emp.initials
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[14.5px] font-semibold text-[#161529]">{emp.name}</p>
                  <p className="text-[12.5px] text-[#7D7C8E]">{emp.status}</p>
                </div>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#161529] tnum">
                <Star className="h-3.5 w-3.5 fill-[#F5C518] text-[#F5C518]" />
                {emp.rating.toFixed(1).replace('.', ',')}
              </span>
            </div>

            <div className="mt-3.5 grid w-full grid-cols-[1fr_1fr_auto] gap-3 text-[12px]">
              <div className="min-w-0">
                <span className="text-[#8C8B9B]">Departamento</span>
                <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#161529]">
                  {emp.department}
                </p>
              </div>
              <div className="min-w-0">
                <span className="text-[#8C8B9B]">Cargo</span>
                <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#161529]">
                  {emp.role}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[#8C8B9B]">Faltas</span>
                <p
                  className={`mt-0.5 text-[14px] font-semibold tnum ${
                    emp.absences === 0 ? 'text-[#22A861]' : 'text-[#D67A34]'
                  }`}
                >
                  {emp.absences}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-[13.5px] text-[#8C8B9B]">
          Nenhum colaborador encontrado para &ldquo;{query}&rdquo;.
        </div>
      )}
    </div>
  );
}

export function ScheduleView() {
  const [filter, setFilter] = useState<'Todos' | 'Confirmado' | 'Check-in' | 'Em andamento' | 'Concluído'>('Todos');
  const rows = HR_SCHEDULE_ITEMS.filter((s) => filter === 'Todos' || s.status === filter);

  return (
    <div className="px-5 py-6 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEFF5]">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#161529]">
            Ponto e agenda
          </h1>
          <p className="mt-1 text-[13.5px] text-[#7D7C8E]">
            Entrevistas, onboardings e reuniões 1:1 · {HR_SCHEDULE_ITEMS.length} eventos hoje
          </p>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto rounded-[12px] bg-[#F5F5FA] p-1">
          {(['Todos', 'Check-in', 'Em andamento', 'Confirmado', 'Concluído'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filter === status
                  ? 'bg-white text-[#161529] shadow-[0_1px_3px_rgba(22,21,41,0.06)]'
                  : 'text-[#6C6B7E] hover:text-[#161529]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#EFEFF5] text-[12px] font-medium text-[#8C8B9B]">
              <th className="py-3 pr-4">Horário</th>
              <th className="py-3 px-4">Participante</th>
              <th className="py-3 px-4">Responsável</th>
              <th className="py-3 px-4">Área · Tipo</th>
              <th className="py-3 px-4">Local</th>
              <th className="py-3 pl-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F3F8]">
            {rows.map((item, idx) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.03 }}
                className="transition-colors hover:bg-[#FAFAFD]"
              >
                <td className="py-3.5 pr-4 font-medium text-[#161529] tnum whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#908FA0]" />
                    {item.time}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-medium text-[#161529]">{item.person}</td>
                <td className="py-3.5 px-4 text-[#59586B]">{item.owner}</td>
                <td className="py-3.5 px-4 text-[#59586B]">
                  {item.department} <span className="text-[#C7C6D4]">·</span> {item.type}
                </td>
                <td className="py-3.5 px-4 text-[#7D7C8E]">{item.location}</td>
                <td className="py-3.5 pl-4 text-right font-medium whitespace-nowrap">
                  <span
                    className={
                      item.status === 'Concluído'
                        ? 'text-[#22A861]'
                        : item.status === 'Em andamento'
                        ? 'text-[#6D58F2]'
                        : item.status === 'Check-in'
                        ? 'text-[#D67A34]'
                        : 'text-[#59586B]'
                    }
                  >
                    {item.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PayrollView({ sources }: { sources: PayrollSource[] }) {
  const totalIn = PAYROLL_ENTRIES.filter((t) => t.type === 'inflow').reduce((a, b) => a + b.amount, 0);
  const totalOut = PAYROLL_ENTRIES.filter((t) => t.type === 'outflow').reduce((a, b) => a + Math.abs(b.amount), 0);

  return (
    <div className="px-5 py-6 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEFF5]">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#161529]">
            Folha salarial
          </h1>
          <p className="mt-1 text-[13.5px] text-[#7D7C8E]">
            Salários, benefícios, encargos e reembolsos do período
          </p>
        </div>
        <div className="flex items-center gap-6 text-[13.5px]">
          <div>
            <span className="text-[#8C8B9B]">Créditos / estornos</span>
            <p className="font-bold text-[#22A861] tnum">+R$ {totalIn.toLocaleString('pt-BR')}</p>
          </div>
          <div className="h-7 w-px bg-[#EFEFF5]" />
          <div>
            <span className="text-[#8C8B9B]">Lançamentos</span>
            <p className="font-bold text-[#161529] tnum">-R$ {totalOut.toLocaleString('pt-BR')}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-x-auto">
          <h2 className="font-display text-[15px] font-semibold text-[#161529] mb-3">
            Lançamentos recentes
          </h2>
          <table className="w-full min-w-[540px] text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#EFEFF5] text-[12px] font-medium text-[#8C8B9B]">
                <th className="py-2.5 pr-3">Descrição</th>
                <th className="py-2.5 px-3">Data</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F3F8]">
              {PAYROLL_ENTRIES.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#FAFAFD] transition-colors">
                  <td className="py-3.5 pr-3">
                    <p className="font-medium text-[#161529]">{tx.description}</p>
                    <p className="text-[12px] text-[#8C8B9B]">
                      {tx.category} · {tx.department}
                    </p>
                  </td>
                  <td className="py-3.5 px-3 text-[#6E6D7F] tnum whitespace-nowrap">{tx.date}</td>
                  <td className="py-3.5 px-3 text-[12.5px] font-medium text-[#59586B]">{tx.status}</td>
                  <td className="py-3.5 pl-3 text-right font-semibold tnum whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        tx.type === 'inflow' ? 'text-[#22A861]' : 'text-[#161529]'
                      }`}
                    >
                      {tx.type === 'inflow' ? (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5 text-[#E06B47]" />
                      )}
                      {tx.type === 'inflow' ? '+' : '-'}R$ {Math.abs(tx.amount).toLocaleString('pt-BR')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 border-t border-[#EFEFF5] pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <RevenueDistribution sources={sources} onExpand={() => {}} expanded />
        </div>
      </div>
    </div>
  );
}

export function AssetsView({ onCreateReorderAlert }: { onCreateReorderAlert: (itemName: string) => void }) {
  const [filter, setFilter] = useState<'Todos' | 'Estoque baixo' | 'Reposição' | 'Disponível'>('Todos');
  const items = ASSET_ITEMS.filter((i) => filter === 'Todos' || i.status === filter);

  return (
    <div className="px-5 py-6 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEFF5]">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#161529]">
            Equipamentos
          </h1>
          <p className="mt-1 text-[13.5px] text-[#7D7C8E]">
            Notebooks, crachás, kits de onboarding e mobiliário corporativo
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-[12px] bg-[#F5F5FA] p-1">
          {(['Todos', 'Reposição', 'Estoque baixo', 'Disponível'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filter === status
                  ? 'bg-white text-[#161529] shadow-[0_1px_3px_rgba(22,21,41,0.06)]'
                  : 'text-[#6C6B7E] hover:text-[#161529]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#EFEFF5] text-[12px] font-medium text-[#8C8B9B]">
              <th className="py-3 pr-4">Item</th>
              <th className="py-3 px-4">Fornecedor</th>
              <th className="py-3 px-4">Estoque / Meta</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 pl-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F3F8]">
            {items.map((item) => {
              const pct = Math.min(100, Math.round((item.stock / item.parLevel) * 100));
              return (
                <tr key={item.id} className="hover:bg-[#FAFAFD] transition-colors">
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-[#161529]">{item.name}</p>
                    <p className="text-[12px] text-[#8C8B9B]">
                      {item.category} · atualizado há {item.updated}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-[#59586B]">{item.supplier}</td>
                  <td className="py-3.5 px-4 tnum">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-[#ECEEF3]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            backgroundColor:
                              item.status === 'Reposição'
                                ? '#E05757'
                                : item.status === 'Estoque baixo'
                                ? '#F08A4B'
                                : '#34B36A',
                          }}
                        />
                      </div>
                      <span className="text-[12.5px] font-medium text-[#161529]">
                        {item.stock} / {item.parLevel} {item.unit}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[13px] font-medium">
                    <span
                      className={
                        item.status === 'Reposição'
                          ? 'text-[#DC4E4E]'
                          : item.status === 'Estoque baixo'
                          ? 'text-[#D67A34]'
                          : 'text-[#22A861]'
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => onCreateReorderAlert(item.name)}
                      className="rounded-[10px] border border-[#ECECF2] bg-white px-3 py-1.5 text-[12px] font-medium text-[#161529] hover:border-[#CFCBEF] hover:bg-[#F5F3FF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Solicitar reposição
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AnalyticsView({
  recruitment,
  departments,
  sources,
}: {
  recruitment: RecruitmentDay[];
  departments: DepartmentStat[];
  sources: PayrollSource[];
}) {
  return (
    <div className="px-5 py-6 md:px-7">
      <div className="pb-5 border-b border-[#EFEFF5]">
        <h1 className="font-display text-[24px] font-bold tracking-[-0.02em] text-[#161529]">
          Análises de RH
        </h1>
        <p className="mt-1 text-[13.5px] text-[#7D7C8E]">
          Funil de recrutamento, distribuição da folha e engajamento por área
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="lg:border-r lg:border-[#EFEFF5] lg:pr-8">
          <AppointmentsChart data={recruitment} onExpand={() => {}} expanded />
        </div>
        <div>
          <RevenueDistribution sources={sources} onExpand={() => {}} expanded />
        </div>
      </div>

      <div className="mt-8 border-t border-[#EFEFF5] pt-6">
        <h2 className="font-display text-[15.5px] font-semibold text-[#161529] mb-4">
          Visão geral dos departamentos
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {departments.map((dept) => (
            <div key={dept.id} className="rounded-[16px] border border-[#EFEFF5] bg-white p-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#FAFAFC] ring-1 ring-[#EFEFF5]">
                  <DepartmentIcon type={dept.icon} />
                </div>
                <p className="text-[14px] font-semibold text-[#161529]">{dept.name}</p>
              </div>
              <p className="mt-4 text-[18px] font-bold text-[#161529] tnum">
                {dept.headcount} pessoas
              </p>
              <p className="mt-0.5 text-[12px] text-[#7D7C8E] tnum">
                {dept.engagement}% engajamento · {dept.openRoles} vagas
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
