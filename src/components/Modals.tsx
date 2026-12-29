import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Phone,
  Search,
  Star,
  UserPlus,
  X,
} from 'lucide-react';
import {
  CompanyUnit,
  DepartmentStat,
  EmployeeStat,
  NavTab,
} from '../data/hrData';
import { DepartmentIcon } from './CareOpsIcons';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-lg',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#161529]/30 backdrop-blur-[3px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidth} rounded-[22px] border border-[#ECECF2] bg-white shadow-[0_24px_64px_rgba(22,21,41,0.18)] overflow-hidden`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EFEFF5] px-6 py-4">
              <div>
                <h3 className="font-display text-[17px] font-bold text-[#161529]">{title}</h3>
                {subtitle && <p className="mt-0.5 text-[13px] text-[#7D7C8E]">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#ECECF2] text-[#7D7C8E] transition-colors hover:bg-[#F6F6FA] hover:text-[#161529] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 max-h-[80vh] overflow-y-auto soft-scroll">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function CreateAlertModal({
  open,
  onClose,
  unitName,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  unitName: string;
  onSubmit: (payload: { title: string; detail: string; severity: 'info' | 'warning' | 'urgent' }) => void;
}) {
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [severity, setSeverity] = useState<'info' | 'warning' | 'urgent'>('warning');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      detail: detail.trim() || `Aviso registrado para ${unitName}.`,
      severity,
    });
    setTitle('');
    setDetail('');
    setSeverity('warning');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Criar alerta de RH"
      subtitle={`Enviar notificação imediata para ${unitName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
            Título do alerta
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Prazo final da avaliação trimestral"
            className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] placeholder:text-[#A09FB0] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
            Detalhes
          </label>
          <textarea
            rows={3}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Adicione contexto, equipe envolvida ou ação esperada..."
            className="w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 py-2.5 text-[14px] text-[#161529] placeholder:text-[#A09FB0] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors resize-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
            Prioridade
          </label>
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'info', label: 'Aviso' },
              { id: 'warning', label: 'Atenção' },
              { id: 'urgent', label: 'Urgente' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSeverity(opt.id)}
                className={`h-10 rounded-[12px] border text-[13px] font-medium transition-colors cursor-pointer ${
                  severity === opt.id
                    ? opt.id === 'urgent'
                      ? 'border-[#F2BDBD] bg-[#FFF5F5] text-[#C93B3B]'
                      : opt.id === 'warning'
                      ? 'border-[#F6D5BA] bg-[#FFF8F2] text-[#C26520]'
                      : 'border-[#CFC9FA] bg-[#F2EFFE] text-[#5B48D8]'
                    : 'border-[#ECECF2] bg-white text-[#59586B] hover:bg-[#F7F8FA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[12px] border border-[#ECECF2] px-4 py-2 text-[13.5px] font-medium text-[#59586B] hover:bg-[#F7F8FA] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-[12px] bg-[#191830] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#262447] cursor-pointer"
          >
            Enviar alerta
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function AddLocationModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (unit: CompanyUnit) => void;
}) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [teams, setTeams] = useState('8');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const teamCount = Math.max(2, Math.min(40, Number(teams) || 8));
    onAdd({
      id: `unit-${Date.now()}`,
      name: name.trim(),
      city: city.trim() || 'São Paulo, SP',
      address: 'Nova unidade',
      teams: teamCount,
      activeStaff: Math.round(teamCount * 12),
      multiplier: Number((0.52 + (teamCount / 24) * 0.72).toFixed(2)),
    });
    setName('');
    setCity('');
    setTeams('8');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Adicionar unidade"
      subtitle="Inclua um novo escritório ou filial no PeopleOps"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
            Nome da unidade
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Unidade Campinas"
            className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] focus:border-[#6D58F2] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Cidade
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Campinas, SP"
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] focus:border-[#6D58F2] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Número de times
            </label>
            <input
              type="number"
              min={2}
              max={40}
              value={teams}
              onChange={(e) => setTeams(e.target.value)}
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum focus:border-[#6D58F2] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[12px] border border-[#ECECF2] px-4 py-2 text-[13.5px] font-medium text-[#59586B] hover:bg-[#F7F8FA] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-[12px] bg-[#191830] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#262447] cursor-pointer"
          >
            <Building2 className="h-4 w-4" />
            <span>Adicionar unidade</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

const AVATAR_COLORS = ['#E6E2FB', '#E2F3EA', '#DDEAFD', '#FCE8E2', '#F4E6D8', '#EBE8FC'];
const DEPARTMENT_OPTIONS = [
  'Engenharia',
  'Produto & Design',
  'Comercial',
  'Operações',
  'Recursos Humanos',
];

export function AddEmployeeModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (employee: EmployeeStat) => void;
}) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState(DEPARTMENT_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<EmployeeStat['status']>('Ativo');
  const [baseSalary, setBaseSalary] = useState('8500');
  const [allowances, setAllowances] = useState('1200');
  const [bonus, setBonus] = useState('800');
  const [otherComp, setOtherComp] = useState('350');

  const parseAmount = (val: string) => {
    const cleaned = val.replace(',', '.').replace(/[^0-9.]/g, '');
    const num = Number(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  };

  const baseVal = parseAmount(baseSalary);
  const allowVal = parseAmount(allowances);
  const bonusVal = parseAmount(bonus);
  const otherVal = parseAmount(otherComp);
  const totalComp = baseVal + allowVal + bonusVal + otherVal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) return;
    const trimmed = name.trim();
    const parts = trimmed.split(/\s+/);
    const initials = (
      (parts[0]?.[0] ?? '') + (parts[parts.length - 1]?.[0] ?? parts[0]?.[1] ?? '')
    ).toUpperCase();

    onAdd({
      id: `emp-${Date.now()}`,
      name: trimmed,
      role: role.trim(),
      department,
      initials: initials || 'CL',
      avatarBg: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      interviews: 0,
      engagement: 92,
      absences: 0,
      rating: 4.8,
      status,
      utilization: 80,
      phone: phone.trim() || '(11) 99000-0000',
      nextEvent: 'Onboarding agendado',
      baseSalary: Math.round(baseVal),
      allowances: Math.round(allowVal),
      bonus: Math.round(bonusVal),
      otherComp: Math.round(otherVal),
    });

    setName('');
    setRole('');
    setDepartment(DEPARTMENT_OPTIONS[0]);
    setPhone('');
    setStatus('Ativo');
    setBaseSalary('8500');
    setAllowances('1200');
    setBonus('800');
    setOtherComp('350');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Adicionar colaborador"
      subtitle="Cadastre dados profissionais e estrutura de remuneração"
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Nome completo
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Camila Ferreira"
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] placeholder:text-[#A09FB0] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Cargo
            </label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Ex: Desenvolvedora Sênior"
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] placeholder:text-[#A09FB0] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Departamento
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3 text-[14px] text-[#161529] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
            >
              {DEPARTMENT_OPTIONS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
              Status inicial
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as EmployeeStat['status'])}
              className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3 text-[14px] text-[#161529] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
            >
              <option value="Ativo">Ativo</option>
              <option value="Remoto">Remoto</option>
              <option value="Em reunião">Em reunião</option>
              <option value="Em pausa">Em pausa</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-[#2F2E41]">
            Telefone
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(11) 99999-9999"
            className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum placeholder:text-[#A09FB0] focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="border-t border-[#EFEFF5] pt-4">
          <p className="mb-3 text-[13px] font-semibold text-[#161529]">
            Remuneração e compensações (mensal)
          </p>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#4D4C5E]">
                Salário base (R$)
              </label>
              <input
                type="number"
                min={0}
                step="50"
                required
                value={baseSalary}
                onChange={(e) => setBaseSalary(e.target.value)}
                className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#4D4C5E]">
                Subsídios (R$)
              </label>
              <input
                type="number"
                min={0}
                step="50"
                value={allowances}
                onChange={(e) => setAllowances(e.target.value)}
                placeholder="VR, VA, transporte, saúde"
                className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#4D4C5E]">
                Bônus (R$)
              </label>
              <input
                type="number"
                min={0}
                step="50"
                value={bonus}
                onChange={(e) => setBonus(e.target.value)}
                className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#4D4C5E]">
                Outras compensações (R$)
              </label>
              <input
                type="number"
                min={0}
                step="50"
                value={otherComp}
                onChange={(e) => setOtherComp(e.target.value)}
                className="h-10 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] px-3.5 text-[14px] text-[#161529] tnum focus:border-[#6D58F2] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-[14px] border border-[#E4E0F8] bg-[#F4F3FE] px-4 py-3">
            <span className="text-[13px] font-medium text-[#4D4C5E]">
              Remuneração total estimada
            </span>
            <span className="font-display text-[17px] font-bold text-[#161529] tnum">
              R$ {Math.round(totalComp).toLocaleString('pt-BR')},00
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[12px] border border-[#ECECF2] px-4 py-2 text-[13.5px] font-medium text-[#59586B] hover:bg-[#F7F8FA] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-[12px] bg-[#191830] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#262447] cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            <span>Adicionar colaborador</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function QuickSearchModal({
  open,
  onClose,
  employees,
  departments,
  onNavigate,
  onSelectEmployee,
}: {
  open: boolean;
  onClose: () => void;
  employees: EmployeeStat[];
  departments: DepartmentStat[];
  onNavigate: (tab: NavTab) => void;
  onSelectEmployee: (emp: EmployeeStat) => void;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matchingEmps = employees.filter(
    (d) => !q || d.name.toLowerCase().includes(q) || d.role.toLowerCase().includes(q)
  );
  const matchingDepts = departments.filter(
    (d) => !q || d.name.toLowerCase().includes(q)
  );
  const allNavTargets: { tab: NavTab; label: string }[] = [
    { tab: 'dashboard', label: 'Painel de RH' },
    { tab: 'employees', label: 'Diretório de colaboradores' },
    { tab: 'schedule', label: 'Ponto e agenda' },
    { tab: 'payroll', label: 'Folha salarial' },
    { tab: 'assets', label: 'Equipamentos' },
    { tab: 'analytics', label: 'Análises completas' },
  ];
  const navTargets = allNavTargets.filter((t) => !q || t.label.toLowerCase().includes(q));

  return (
    <ModalShell open={open} onClose={onClose} title="Busca rápida" maxWidth="max-w-lg">
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8B9B]" />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar colaboradores, áreas ou módulos..."
          className="h-11 w-full rounded-[12px] border border-[#E6E6EE] bg-[#FAFAFD] pl-10 pr-4 text-[14px] text-[#161529] focus:border-[#6D58F2] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {navTargets.length > 0 && (
          <div>
            <p className="mb-1.5 text-[11.5px] font-medium text-[#8C8B9B]">Módulos</p>
            <div className="space-y-1">
              {navTargets.map((item) => (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => {
                    onNavigate(item.tab);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left text-[13.5px] font-medium text-[#2A293C] hover:bg-[#F3F1FF] hover:text-[#5B48D8] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="text-[11.5px] text-[#9B9AAA]">Abrir</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchingEmps.length > 0 && (
          <div>
            <p className="mb-1.5 text-[11.5px] font-medium text-[#8C8B9B]">Colaboradores</p>
            <div className="space-y-1">
              {matchingEmps.slice(0, 4).map((emp) => (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => {
                    onSelectEmployee(emp);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-left hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <div>
                    <p className="text-[13.5px] font-medium text-[#161529]">{emp.name}</p>
                    <p className="text-[12px] text-[#8C8B9B]">{emp.role}</p>
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#22A861] tnum">
                    {emp.engagement}% engaj.
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchingDepts.length > 0 && (
          <div>
            <p className="mb-1.5 text-[11.5px] font-medium text-[#8C8B9B]">Departamentos</p>
            <div className="grid grid-cols-2 gap-1.5">
              {matchingDepts.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => {
                    onNavigate('analytics');
                    onClose();
                  }}
                  className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[13px] font-medium text-[#2A293C] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <span className="truncate">{dept.name}</span>
                  <span className="ml-auto text-[12px] text-[#22A861] tnum">{dept.headcount}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

export function EmployeeDetailModal({
  employee,
  onClose,
}: {
  employee: EmployeeStat | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={!!employee}
      onClose={onClose}
      title={employee ? employee.name : ''}
      subtitle={employee ? `${employee.role} · ${employee.department}` : ''}
      maxWidth="max-w-md"
    >
      {employee && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[16px] text-[18px] font-bold text-[#161529] ring-1 ring-black/5"
              style={{ backgroundColor: employee.avatarBg }}
            >
              {employee.avatar ? (
                <img
                  src={employee.avatar}
                  alt={employee.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                employee.initials
              )}
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#22A861]">{employee.status}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#59586B] tnum">
                <Phone className="h-3.5 w-3.5 text-[#8C8B9B]" />
                {employee.phone}
              </p>
              <p className="mt-0.5 text-[12.5px] text-[#8C8B9B]">
                Próximo evento: {employee.nextEvent}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-[16px] bg-[#F7F8FA] p-4">
            <div>
              <span className="text-[12px] text-[#8C8B9B]">Departamento</span>
              <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#161529]">
                {employee.department}
              </p>
            </div>
            <div>
              <span className="text-[12px] text-[#8C8B9B]">Faltas</span>
              <p
                className={`mt-0.5 text-[18px] font-bold tnum ${
                  employee.absences === 0 ? 'text-[#22A861]' : 'text-[#D67A34]'
                }`}
              >
                {employee.absences}
              </p>
            </div>
            <div>
              <span className="text-[12px] text-[#8C8B9B]">Avaliação</span>
              <p className="mt-0.5 flex items-center gap-1 text-[18px] font-bold text-[#161529] tnum">
                <Star className="h-4 w-4 fill-[#F5C518] text-[#F5C518]" />
                {employee.rating.toFixed(1).replace('.', ',')}
              </p>
            </div>
          </div>

          <div className="rounded-[16px] border border-[#EFEFF5] bg-white p-4">
            <p className="mb-3 text-[12.5px] font-semibold text-[#161529]">
              Remuneração mensal
            </p>
            <div className="space-y-2 text-[13px] tnum">
              <div className="flex items-center justify-between">
                <span className="text-[#6E6D7F]">Salário base</span>
                <span className="font-medium text-[#161529]">
                  R$ {employee.baseSalary.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6E6D7F]">Subsídios</span>
                <span className="font-medium text-[#161529]">
                  R$ {employee.allowances.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6E6D7F]">Bônus</span>
                <span className="font-medium text-[#161529]">
                  R$ {employee.bonus.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6E6D7F]">Outras compensações</span>
                <span className="font-medium text-[#161529]">
                  R$ {employee.otherComp.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#EFEFF5] pt-2.5 text-[13.5px]">
                <span className="font-semibold text-[#161529]">Total mensal</span>
                <span className="font-bold text-[#6D58F2]">
                  R${' '}
                  {(
                    employee.baseSalary +
                    employee.allowances +
                    employee.bonus +
                    employee.otherComp
                  ).toLocaleString('pt-BR')}
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
              <span className="text-[#6E6D7F]">Alocação da agenda</span>
              <span className="font-semibold text-[#6D58F2] tnum">{employee.utilization}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECEEF3]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: employee.utilization / 100 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left rounded-full bg-[#6D58F2]"
              />
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function AllDepartmentsModal({
  open,
  onClose,
  departments,
}: {
  open: boolean;
  onClose: () => void;
  departments: DepartmentStat[];
}) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Todos os departamentos"
      subtitle="Headcount, engajamento, vagas abertas e tempo médio de casa"
      maxWidth="max-w-xl"
    >
      <div className="divide-y divide-[#EFEFF5]">
        {departments.map((dept) => (
          <div key={dept.id} className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#FAFAFC] ring-1 ring-[#EFEFF5]">
                <DepartmentIcon type={dept.icon} />
              </div>
              <div>
                <p className="text-[14.5px] font-semibold text-[#161529]">{dept.name}</p>
                <p className="text-[12px] text-[#8C8B9B] tnum">
                  {dept.leadsCount} líderes · {dept.openRoles} vagas abertas · média {dept.avgTenure}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 text-[13px] tnum">
              <div className="text-right">
                <p className="font-semibold text-[#22A861]">{dept.headcount} pessoas</p>
                <p className="text-[11.5px] text-[#8C8B9B]">Equipe</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#6D58F2]">{dept.engagement}%</p>
                <p className="text-[11.5px] text-[#8C8B9B]">Engajamento</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}
