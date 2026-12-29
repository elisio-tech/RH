export type NavTab =
  | 'dashboard'
  | 'employees'
  | 'schedule'
  | 'payroll'
  | 'assets'
  | 'analytics';

export type TimeframeKey = 'this_week' | 'last_week' | 'this_month' | 'this_quarter';

export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  format: 'brl_cents' | 'integer' | 'percent_comma';
  comparisonLabel: string;
  trend: string;
  trendTone: 'positive' | 'caution';
}

export interface RecruitmentDay {
  day: string;
  count: number;
  capacity: number;
  highlight: boolean;
  scheduled: number;
  screenings: number;
}

export interface EmployeeStat {
  id: string;
  name: string;
  displayName?: string;
  role: string;
  avatar?: string;
  initials: string;
  avatarBg: string;
  interviews: number;
  engagement: number;
  absences: number;
  rating: number;
  status: 'Ativo' | 'Em reunião' | 'Em pausa' | 'Remoto';
  department: string;
  utilization: number;
  phone: string;
  nextEvent: string;
  baseSalary: number;
  allowances: number;
  bonus: number;
  otherComp: number;
}

export interface PayrollSource {
  id: string;
  name: string;
  percent: number;
  amount: number;
  color: string;
  delta: string;
}

export interface DepartmentStat {
  id: string;
  name: string;
  icon: 'engineering' | 'product' | 'sales' | 'operations' | 'hr';
  headcount: number;
  engagement: number;
  progress: number;
  openRoles: number;
  leadsCount: number;
  avgTenure: string;
}

export interface CompanyUnit {
  id: string;
  name: string;
  city: string;
  address: string;
  teams: number;
  activeStaff: number;
  multiplier: number;
}

export interface AlertNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  severity: 'info' | 'warning' | 'urgent';
  read: boolean;
  unit: string;
}

export interface HrScheduleItem {
  id: string;
  time: string;
  person: string;
  owner: string;
  department: string;
  type: 'Entrevista' | 'Onboarding' | '1:1' | 'Avaliação';
  status: 'Check-in' | 'Confirmado' | 'Em andamento' | 'Concluído';
  location: string;
}

export interface AssetItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  parLevel: number;
  unit: string;
  status: 'Disponível' | 'Estoque baixo' | 'Reposição';
  supplier: string;
  updated: string;
}

export interface PayrollEntry {
  id: string;
  date: string;
  description: string;
  category: string;
  department: string;
  amount: number;
  type: 'inflow' | 'outflow';
  status: 'Liquidado' | 'Pendente' | 'Processando';
}

export const INITIAL_UNITS: CompanyUnit[] = [
  {
    id: 'sp',
    name: 'Unidade São Paulo',
    city: 'São Paulo, SP',
    address: 'Av. Paulista, 1420 · 8º andar',
    teams: 12,
    activeStaff: 142,
    multiplier: 1,
  },
  {
    id: 'ctba',
    name: 'Unidade Curitiba',
    city: 'Curitiba, PR',
    address: 'Rua XV de Novembro, 610',
    teams: 8,
    activeStaff: 94,
    multiplier: 0.72,
  },
  {
    id: 'bh',
    name: 'Unidade Belo Horizonte',
    city: 'Belo Horizonte, MG',
    address: 'Av. do Contorno, 4280',
    teams: 6,
    activeStaff: 68,
    multiplier: 0.56,
  },
];

export const TIMEFRAME_OPTIONS: {
  key: TimeframeKey;
  label: string;
  compareSuffix: string;
  scale: number;
}[] = [
  { key: 'this_week', label: 'Esta semana', compareSuffix: 'semana passada', scale: 1 },
  { key: 'last_week', label: 'Semana passada', compareSuffix: 'semana anterior', scale: 0.94 },
  { key: 'this_month', label: 'Este mês', compareSuffix: 'mês passado', scale: 4.05 },
  { key: 'this_quarter', label: 'Este trimestre', compareSuffix: 'trimestre anterior', scale: 12.1 },
];

export const INITIAL_NOTIFICATIONS: AlertNotification[] = [
  {
    id: 'n1',
    title: 'Avaliações pendentes em Engenharia',
    detail: '14 feedbacks do ciclo trimestral aguardam envio dos líderes.',
    time: '8 min',
    severity: 'warning',
    read: false,
    unit: 'Unidade São Paulo',
  },
  {
    id: 'n2',
    title: 'Estoque de kits de onboarding baixo',
    detail: 'Restam apenas 9 kits completos no almoxarifado central.',
    time: '27 min',
    severity: 'urgent',
    read: false,
    unit: 'Unidade São Paulo',
  },
  {
    id: 'n3',
    title: 'Alisha Richards atingiu meta semanal',
    detail: '38 entrevistas e triagens concluídas para vagas prioritárias.',
    time: '1 h',
    severity: 'info',
    read: false,
    unit: 'Unidade São Paulo',
  },
  {
    id: 'n4',
    title: 'Fechamento da folha pronto para revisão',
    detail: 'Lote de benefícios e VR validado pelo financeiro.',
    time: '2 h',
    severity: 'info',
    read: false,
    unit: 'Unidade São Paulo',
  },
];

export const BASE_EMPLOYEES: EmployeeStat[] = [
  {
    id: 'alisha',
    name: 'Alisha Richards',
    role: 'People & D&I',
    avatar: '/assets/avatars/alisha.png',
    initials: 'AR',
    avatarBg: '#E6E2FB',
    interviews: 38,
    engagement: 94,
    absences: 0,
    rating: 4.8,
    status: 'Ativo',
    department: 'Recursos Humanos',
    utilization: 88,
    phone: '(11) 99412-0148',
    nextEvent: '11:30 · Entrevista',
    baseSalary: 9500,
    allowances: 1400,
    bonus: 1200,
    otherComp: 450,
  },
  {
    id: 'andrew',
    name: 'Andrew Piterson',
    displayName: 'Andrew Piters...',
    role: 'Tech Recruiter',
    avatar: '/assets/avatars/andrew.png',
    initials: 'AP',
    avatarBg: '#F4E6D8',
    interviews: 22,
    engagement: 91,
    absences: 1,
    rating: 4.6,
    status: 'Em reunião',
    department: 'Engenharia',
    utilization: 82,
    phone: '(11) 98210-0182',
    nextEvent: '13:15 · Alinhamento',
    baseSalary: 11200,
    allowances: 1500,
    bonus: 1800,
    otherComp: 600,
  },
  {
    id: 'maria',
    name: 'Maria Weber',
    role: 'People Partner',
    avatar: '/assets/avatars/maria.png',
    initials: 'MW',
    avatarBg: '#E2F3EA',
    interviews: 18,
    engagement: 96,
    absences: 0,
    rating: 4.9,
    status: 'Ativo',
    department: 'Produto & Design',
    utilization: 74,
    phone: '(11) 97655-0194',
    nextEvent: '10:45 · 1:1 Liderança',
    baseSalary: 10800,
    allowances: 1450,
    bonus: 1500,
    otherComp: 500,
  },
  {
    id: 'lucas',
    name: 'Lucas Mendes',
    role: 'Treinamento & T&D',
    initials: 'LM',
    avatarBg: '#DDEAFD',
    interviews: 26,
    engagement: 89,
    absences: 2,
    rating: 4.7,
    status: 'Remoto',
    department: 'Operações',
    utilization: 79,
    phone: '(11) 98120-0123',
    nextEvent: '14:00 · Workshop',
    baseSalary: 8900,
    allowances: 1300,
    bonus: 950,
    otherComp: 400,
  },
  {
    id: 'sofia',
    name: 'Sofia Laurent',
    role: 'Analista de Folha',
    initials: 'SL',
    avatarBg: '#FCE8E2',
    interviews: 31,
    engagement: 92,
    absences: 0,
    rating: 4.8,
    status: 'Em pausa',
    department: 'Recursos Humanos',
    utilization: 84,
    phone: '(11) 97430-0167',
    nextEvent: '15:10 · Revisão VR',
    baseSalary: 8400,
    allowances: 1250,
    bonus: 800,
    otherComp: 350,
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    role: 'Coord. de Talentos',
    initials: 'DB',
    avatarBg: '#EBE8FC',
    interviews: 19,
    engagement: 87,
    absences: 1,
    rating: 4.6,
    status: 'Ativo',
    department: 'Comercial',
    utilization: 76,
    phone: '(11) 96321-0115',
    nextEvent: '16:00 · Painel final',
    baseSalary: 12400,
    allowances: 1600,
    bonus: 2100,
    otherComp: 700,
  },
];

export const BASE_PAYROLL_SOURCES: PayrollSource[] = [
  { id: 'salaries', name: 'Salários base', percent: 54, amount: 260550, color: '#6D58F2', delta: '+2,8%' },
  { id: 'benefits', name: 'Benefícios e VR', percent: 18, amount: 86850, color: '#34B36A', delta: '+4,1%' },
  { id: 'taxes', name: 'Encargos legais', percent: 12, amount: 57900, color: '#C6BDFC', delta: '+1,5%' },
  { id: 'training', name: 'Treinamentos', percent: 7, amount: 33775, color: '#F08A4B', delta: '+6,2%' },
  { id: 'recruiting', name: 'Recrutamento', percent: 5, amount: 24125, color: '#49A6F2', delta: '-1,4%' },
  { id: 'bonus', name: 'Bônus e prêmios', percent: 4, amount: 19300, color: '#D4D7DF', delta: '+3,0%' },
];

export const BASE_DEPARTMENTS: DepartmentStat[] = [
  {
    id: 'engineering',
    name: 'Engenharia',
    icon: 'engineering',
    headcount: 142,
    engagement: 88,
    progress: 74,
    openRoles: 8,
    leadsCount: 9,
    avgTenure: '2,8 anos',
  },
  {
    id: 'product',
    name: 'Produto & Design',
    icon: 'product',
    headcount: 58,
    engagement: 91,
    progress: 81,
    openRoles: 3,
    leadsCount: 4,
    avgTenure: '2,4 anos',
  },
  {
    id: 'sales',
    name: 'Comercial',
    icon: 'sales',
    headcount: 84,
    engagement: 79,
    progress: 62,
    openRoles: 5,
    leadsCount: 6,
    avgTenure: '1,9 anos',
  },
  {
    id: 'operations',
    name: 'Operações',
    icon: 'operations',
    headcount: 96,
    engagement: 84,
    progress: 68,
    openRoles: 2,
    leadsCount: 7,
    avgTenure: '3,2 anos',
  },
  {
    id: 'hr',
    name: 'Recursos Humanos',
    icon: 'hr',
    headcount: 24,
    engagement: 94,
    progress: 86,
    openRoles: 1,
    leadsCount: 3,
    avgTenure: '3,5 anos',
  },
];

export const BASE_RECRUITMENT_LOAD: RecruitmentDay[] = [
  { day: 'Seg', count: 108, capacity: 210, highlight: false, scheduled: 86, screenings: 22 },
  { day: 'Ter', count: 168, capacity: 210, highlight: true, scheduled: 136, screenings: 32 },
  { day: 'Qua', count: 208, capacity: 210, highlight: false, scheduled: 170, screenings: 38 },
  { day: 'Qui', count: 130, capacity: 210, highlight: false, scheduled: 104, screenings: 26 },
  { day: 'Sex', count: 208, capacity: 210, highlight: true, scheduled: 172, screenings: 36 },
  { day: 'Sáb', count: 88, capacity: 210, highlight: false, scheduled: 68, screenings: 20 },
];

export const HR_SCHEDULE_ITEMS: HrScheduleItem[] = [
  { id: 's1', time: '09:00', person: 'Clara Bennett', owner: 'Alisha Richards', department: 'Engenharia', type: 'Entrevista', status: 'Concluído', location: 'Sala 201' },
  { id: 's2', time: '09:30', person: 'Marcus Hill', owner: 'Andrew Piterson', department: 'Engenharia', type: 'Avaliação', status: 'Em andamento', location: 'Meet · Sala 2' },
  { id: 's3', time: '10:15', person: 'Elena Rossi', owner: 'Maria Weber', department: 'Produto & Design', type: '1:1', status: 'Check-in', location: 'Sala 108' },
  { id: 's4', time: '10:45', person: 'Noah Takahashi', owner: 'Lucas Mendes', department: 'Operações', type: 'Onboarding', status: 'Confirmado', location: 'Auditório B' },
  { id: 's5', time: '11:30', person: 'Hannah Patel', owner: 'Sofia Laurent', department: 'Recursos Humanos', type: '1:1', status: 'Confirmado', location: 'Sala 115' },
  { id: 's6', time: '13:00', person: 'Victor Alvarez', owner: 'Andrew Piterson', department: 'Comercial', type: 'Entrevista', status: 'Confirmado', location: 'Meet · Sala 4' },
  { id: 's7', time: '14:15', person: 'Maya Lindqvist', owner: 'Alisha Richards', department: 'Produto & Design', type: 'Avaliação', status: 'Confirmado', location: 'Sala 203' },
];

export const ASSET_ITEMS: AssetItem[] = [
  { id: 'i1', name: 'Kits de Onboarding', category: 'Admissão', stock: 9, parLevel: 30, unit: 'kits', status: 'Reposição', supplier: 'KitBrand SP', updated: '27 min' },
  { id: 'i2', name: 'Notebooks Corporativos 14"', category: 'Hardware', stock: 46, parLevel: 35, unit: 'unid.', status: 'Disponível', supplier: 'TechSupply', updated: '2 h' },
  { id: 'i3', name: 'Crachás e Cordões NFC', category: 'Acesso', stock: 18, parLevel: 25, unit: 'pares', status: 'Estoque baixo', supplier: 'IDCard Pro', updated: '4 h' },
  { id: 'i4', name: 'Headsets USB Cancelamento', category: 'Periféricos', stock: 74, parLevel: 50, unit: 'unid.', status: 'Disponível', supplier: 'AudioCorp', updated: 'Ontem' },
  { id: 'i5', name: 'Cadeiras Ergonômicas Home', category: 'Benefício', stock: 12, parLevel: 20, unit: 'unid.', status: 'Estoque baixo', supplier: 'ErgoOffice', updated: 'Ontem' },
  { id: 'i6', name: 'Monitores 27" IPS', category: 'Hardware', stock: 38, parLevel: 28, unit: 'unid.', status: 'Disponível', supplier: 'TechSupply', updated: '2 dias' },
];

export const PAYROLL_ENTRIES: PayrollEntry[] = [
  { id: 'f1', date: '28 dez 2026', description: 'Reembolso de curso corporativo', category: 'Treinamentos', department: 'Engenharia', amount: -4820, type: 'outflow', status: 'Liquidado' },
  { id: 'f2', date: '28 dez 2026', description: 'Crédito incentivo governo / PAT', category: 'Benefícios', department: 'Geral', amount: 18400, type: 'inflow', status: 'Liquidado' },
  { id: 'f3', date: '27 dez 2026', description: 'Provisão bônus trimestral', category: 'Bônus', department: 'Comercial', amount: -24600, type: 'outflow', status: 'Processando' },
  { id: 'f4', date: '27 dez 2026', description: 'Folha salarial · lote principal', category: 'Salários', department: 'Todas áreas', amount: -260550, type: 'outflow', status: 'Liquidado' },
  { id: 'f5', date: '26 dez 2026', description: 'Estorno plano de saúde (deslig.)', category: 'Benefícios', department: 'Operações', amount: 6450, type: 'inflow', status: 'Liquidado' },
  { id: 'f6', date: '25 dez 2026', description: 'Vale-refeição e transporte', category: 'Benefícios', department: 'Geral', amount: -62400, type: 'outflow', status: 'Pendente' },
];

export function buildDashboardSnapshot(unit: CompanyUnit, timeframe: TimeframeKey) {
  const tf = TIMEFRAME_OPTIONS.find((t) => t.key === timeframe) ?? TIMEFRAME_OPTIONS[0];
  const isBase = unit.id === 'sp' && timeframe === 'this_week';

  if (isBase) {
    return {
      compareSuffix: tf.compareSuffix,
      kpis: [
        { id: 'payroll', label: 'Folha salarial', value: 482500, format: 'brl_cents', comparisonLabel: 'R$ 471.200 semana passada', trend: '+ 2,4%', trendTone: 'positive' },
        { id: 'benefits', label: 'Custo de benefícios', value: 118400, format: 'brl_cents', comparisonLabel: 'R$ 112.900 semana passada', trend: '+ 4,1%', trendTone: 'caution' },
        { id: 'headcount', label: 'Colaboradores ativos', value: 1020, format: 'integer', comparisonLabel: '998 semana passada', trend: '+ 2,2%', trendTone: 'positive' },
        { id: 'cost_per_emp', label: 'Custo por pessoa', value: 589, format: 'brl_cents', comparisonLabel: 'R$ 562,00 semana passada', trend: '+ 4,8%', trendTone: 'positive' },
        { id: 'retention', label: 'Taxa de retenção', value: 95.6, format: 'percent_comma', comparisonLabel: '94,1% semana passada', trend: '+ 1,5%', trendTone: 'positive' },
      ] as KpiMetric[],
      recruitment: BASE_RECRUITMENT_LOAD,
      employees: BASE_EMPLOYEES,
      hiredThisPeriod: 18,
      goalPercent: '92%',
      payrollSources: BASE_PAYROLL_SOURCES,
      departments: BASE_DEPARTMENTS,
    };
  }

  const m = unit.multiplier * tf.scale;
  const payroll = Math.round(482500 * m);
  const benefits = Math.round(118400 * m * (timeframe === 'last_week' ? 0.96 : 1.01));
  const headcount = Math.round(1020 * unit.multiplier * (timeframe === 'this_quarter' ? 1.04 : 1));
  const costPerEmp = Math.round(589 * (0.95 + unit.multiplier * 0.05));
  const retention = Math.min(98.4, Number((93.8 + unit.multiplier * 2.1 + (timeframe === 'this_month' ? 0.6 : timeframe === 'this_quarter' ? 1.1 : -0.4)).toFixed(1)));

  const dayPatterns: Record<TimeframeKey, number[]> = {
    this_week: [108, 168, 208, 130, 208, 88],
    last_week: [96, 148, 182, 144, 178, 72],
    this_month: [142, 188, 198, 164, 204, 118],
    this_quarter: [158, 194, 205, 176, 199, 134],
  };
  const pat = dayPatterns[timeframe];
  const recruitment: RecruitmentDay[] = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day, idx) => {
    const raw = Math.round(pat[idx] * (0.78 + unit.multiplier * 0.22));
    const count = Math.min(208, Math.max(54, raw));
    const screenings = Math.round(count * 0.18);
    return {
      day,
      count,
      capacity: 210,
      highlight: idx === 1 || idx === 4,
      scheduled: count - screenings,
      screenings,
    };
  });

  const payrollSources = BASE_PAYROLL_SOURCES.map((s) => ({
    ...s,
    amount: Math.round(s.amount * m),
  }));

  const employees = BASE_EMPLOYEES.map((e, i) => ({
    ...e,
    interviews: Math.max(8, Math.round(e.interviews * (0.75 + unit.multiplier * 0.25) * (timeframe === 'this_month' ? 3.2 : timeframe === 'this_quarter' ? 8.1 : 1))),
    engagement: Math.min(99, Math.max(76, e.engagement + (i % 2 === 0 ? 1 : -1))),
    utilization: Math.min(97, Math.round(e.utilization * (0.94 + unit.multiplier * 0.05))),
  }));

  const departments = BASE_DEPARTMENTS.map((dept, i) => ({
    ...dept,
    headcount: Math.max(12, Math.round(dept.headcount * unit.multiplier)),
    engagement: Math.min(98, Math.max(72, Math.round(dept.engagement + (unit.multiplier - 1) * 4 + (i % 2 === 0 ? 1 : -1)))),
    progress: Math.min(96, Math.max(42, Math.round(dept.progress + (unit.multiplier - 1) * 14 + (i % 2 === 0 ? 3 : -2)))),
  }));

  return {
    compareSuffix: tf.compareSuffix,
    kpis: [
      { id: 'payroll', label: 'Folha salarial', value: payroll, format: 'brl_cents', comparisonLabel: `R$ ${Math.round(payroll * 0.972).toLocaleString('pt-BR')} ${tf.compareSuffix}`, trend: '+ 2,8%', trendTone: 'positive' },
      { id: 'benefits', label: 'Custo de benefícios', value: benefits, format: 'brl_cents', comparisonLabel: `R$ ${Math.round(benefits * 0.964).toLocaleString('pt-BR')} ${tf.compareSuffix}`, trend: '+ 3,6%', trendTone: 'caution' },
      { id: 'headcount', label: 'Colaboradores ativos', value: headcount, format: 'integer', comparisonLabel: `${Math.round(headcount * 0.97).toLocaleString('pt-BR')} ${tf.compareSuffix}`, trend: '+ 3,1%', trendTone: 'positive' },
      { id: 'cost_per_emp', label: 'Custo por pessoa', value: costPerEmp, format: 'brl_cents', comparisonLabel: `R$ ${(costPerEmp - 24).toLocaleString('pt-BR')},00 ${tf.compareSuffix}`, trend: '+ 4,2%', trendTone: 'positive' },
      { id: 'retention', label: 'Taxa de retenção', value: retention, format: 'percent_comma', comparisonLabel: `${(retention - 1.2).toFixed(1).replace('.', ',')}% ${tf.compareSuffix}`, trend: '+ 1,2%', trendTone: 'positive' },
    ] as KpiMetric[],
    recruitment,
    employees,
    hiredThisPeriod: Math.max(6, Math.round(18 * m)),
    goalPercent: `${Math.min(100, Math.round(86 + unit.multiplier * 6))}%`,
    payrollSources,
    departments,
  };
}
