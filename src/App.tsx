import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Settings,
  TrendingUp,
} from 'lucide-react';
import {
  AlertNotification,
  CompanyUnit,
  EmployeeStat,
  INITIAL_NOTIFICATIONS,
  INITIAL_UNITS,
  NavTab,
  TIMEFRAME_OPTIONS,
  TimeframeKey,
  buildDashboardSnapshot,
} from './data/hrData';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AnimatedNumber } from './components/AnimatedNumber';
import { AppointmentsChart } from './components/AppointmentsChart';
import { DoctorsPerformance } from './components/DoctorsPerformance';
import { RevenueDistribution } from './components/RevenueDistribution';
import { DepartmentsPerformance } from './components/DepartmentsPerformance';
import {
  AnalyticsView,
  AssetsView,
  EmployeesView,
  PayrollView,
  ScheduleView,
} from './components/SecondaryViews';
import {
  AddEmployeeModal,
  AllDepartmentsModal,
  CreateAlertModal,
  EmployeeDetailModal,
  ModalShell,
  QuickSearchModal,
} from './components/Modals';

export default function App() {
  const [units, setUnits] = useState<CompanyUnit[]>(INITIAL_UNITS);
  const [selectedUnit, setSelectedUnit] = useState<CompanyUnit>(INITIAL_UNITS[0]);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('this_week');
  const [notifications, setNotifications] = useState<AlertNotification[]>(INITIAL_NOTIFICATIONS);

  const [tfOpen, setTfOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showTrends, setShowTrends] = useState(true);
  const [compactMetrics, setCompactMetrics] = useState(false);

  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);
  const [customEmployees, setCustomEmployees] = useState<EmployeeStat[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeStat | null>(null);
  const [expandedPanel, setExpandedPanel] = useState<'recruitment' | 'payroll' | null>(null);
  const [allDeptsOpen, setAllDeptsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const tfRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const snapshot = useMemo(
    () => buildDashboardSnapshot(selectedUnit, timeframe),
    [selectedUnit, timeframe]
  );

  const allEmployees = useMemo(
    () => [...customEmployees, ...snapshot.employees],
    [customEmployees, snapshot.employees]
  );

  const currentTfLabel =
    TIMEFRAME_OPTIONS.find((t) => t.key === timeframe)?.label ?? 'Esta semana';

  const triggerToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (tfRef.current && !tfRef.current.contains(e.target as Node)) setTfOpen(false);
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node))
        setSettingsOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleCreateAlert = (payload: {
    title: string;
    detail: string;
    severity: 'info' | 'warning' | 'urgent';
  }) => {
    const next: AlertNotification = {
      id: `n-${Date.now()}`,
      title: payload.title,
      detail: payload.detail,
      time: 'Agora',
      severity: payload.severity,
      read: false,
      unit: selectedUnit.name,
    };
    setNotifications((prev) => [next, ...prev]);
    triggerToast(`Alerta enviado para ${selectedUnit.name}`);
  };

  const handleAddEmployee = (emp: EmployeeStat) => {
    setCustomEmployees((prev) => [emp, ...prev]);
    const total = emp.baseSalary + emp.allowances + emp.bonus + emp.otherComp;
    triggerToast(
      `Colaborador adicionado: ${emp.name} (R$ ${total.toLocaleString('pt-BR')})`
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex min-h-screen w-full bg-white"
      >
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          selectedUnit={selectedUnit}
          unreadCount={unreadCount}
          onCreateAlert={() => setAlertModalOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenAddEmployee={() => setAddEmployeeOpen(true)}
          onResetDashboard={() => setActiveTab('dashboard')}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            units={units}
            selectedUnit={selectedUnit}
            onSelectUnit={(u) => {
              setSelectedUnit(u);
              triggerToast(`Exibindo ${u.name}`);
            }}
            onOpenAddEmployee={() => setAddEmployeeOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenMobileMenu={() => setMobileSidebarOpen(true)}
            notifications={notifications}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            onDismissNotification={(id) =>
              setNotifications((prev) => prev.filter((n) => n.id !== id))
            }
            onResetDashboard={() => setActiveTab('dashboard')}
          />

          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.main
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                {/* Title Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-6 pb-5 md:px-7 md:pt-7 md:pb-6">
                  <h1 className="font-display text-[25px] md:text-[28px] font-bold tracking-[-0.025em] text-[#161529]">
                    Painel de RH
                  </h1>

                  <div className="flex items-center gap-2.5">
                    <div ref={tfRef} className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setTfOpen((v) => !v);
                          setSettingsOpen(false);
                        }}
                        className="flex h-10 items-center gap-2.5 rounded-[12px] border border-[#ECECF2] bg-white px-3.5 text-[13.5px] font-medium text-[#1E1D31] transition-colors hover:border-[#D7D6E6] hover:bg-[#FAFAFD] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
                      >
                        <span>{currentTfLabel}</span>
                        <motion.span
                          animate={{ rotate: tfOpen ? 180 : 0 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center"
                        >
                          <ChevronDown className="h-4 w-4 text-[#7C7B8C]" strokeWidth={1.9} />
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {tfOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 5, scale: 0.97 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute right-0 top-full z-20 mt-2 w-48 rounded-[16px] border border-[#ECECF2] bg-white p-1.5 shadow-[0_14px_36px_rgba(22,21,41,0.09)]"
                          >
                            {TIMEFRAME_OPTIONS.map((opt) => (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => {
                                  setTimeframe(opt.key);
                                  setTfOpen(false);
                                }}
                                className={`flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                                  timeframe === opt.key
                                    ? 'bg-[#F2EFFE] text-[#5B48D8]'
                                    : 'text-[#3B3A4E] hover:bg-[#F7F8FA]'
                                }`}
                              >
                                <span>{opt.label}</span>
                                {timeframe === opt.key && (
                                  <Check className="h-3.5 w-3.5 text-[#6D58F2]" strokeWidth={2.5} />
                                )}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div ref={settingsRef} className="relative">
                      <motion.button
                        type="button"
                        whileHover={{ rotate: 24 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.22 }}
                        onClick={() => {
                          setSettingsOpen((v) => !v);
                          setTfOpen(false);
                        }}
                        aria-label="Opções de exibição"
                        className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#ECECF2] bg-white text-[#353447] transition-colors hover:border-[#D7D6E6] hover:bg-[#FAFAFD] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
                      >
                        <Settings className="h-[18px] w-[18px]" strokeWidth={1.8} />
                      </motion.button>

                      <AnimatePresence>
                        {settingsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 5, scale: 0.97 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute right-0 top-full z-20 mt-2 w-60 rounded-[16px] border border-[#ECECF2] bg-white p-3 shadow-[0_14px_36px_rgba(22,21,41,0.09)]"
                          >
                            <p className="mb-2.5 text-[12.5px] font-semibold text-[#161529]">
                              Opções de exibição
                            </p>
                            <label className="flex items-center justify-between py-1.5 text-[13px] text-[#4D4C5E] cursor-pointer">
                              <span>Mostrar comparações</span>
                              <input
                                type="checkbox"
                                checked={showTrends}
                                onChange={(e) => setShowTrends(e.target.checked)}
                                className="h-4 w-4 accent-[#6D58F2] rounded cursor-pointer"
                              />
                            </label>
                            <label className="flex items-center justify-between py-1.5 text-[13px] text-[#4D4C5E] cursor-pointer">
                              <span>Espaçamento compacto</span>
                              <input
                                type="checkbox"
                                checked={compactMetrics}
                                onChange={(e) => setCompactMetrics(e.target.checked)}
                                className="h-4 w-4 accent-[#6D58F2] rounded cursor-pointer"
                              />
                            </label>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* 5-Column KPI Metrics Strip */}
                <section
                  aria-label="Indicadores principais"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-[#EFEFF5]"
                >
                  {snapshot.kpis.map((kpi, idx) => (
                    <motion.div
                      key={kpi.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.04 + idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`group relative px-5 md:px-7 ${
                        compactMetrics ? 'py-3.5' : 'pt-2 pb-6 md:pb-7'
                      } ${
                        idx < snapshot.kpis.length - 1
                          ? 'border-b sm:border-b-0 lg:border-r border-[#EFEFF5]'
                          : ''
                      } ${
                        idx % 2 === 0 ? 'sm:border-r lg:border-r border-[#EFEFF5]' : 'sm:border-r-0 lg:border-r'
                      } ${idx === snapshot.kpis.length - 1 ? 'lg:border-r-0' : ''} transition-colors hover:bg-[#FCFCFF]`}
                    >
                      <p className="text-[13px] font-medium text-[#3F3E52]">{kpi.label}</p>
                      <p className="mt-3 font-display text-[22px] xl:text-[24px] font-bold leading-none tracking-[-0.025em] text-[#161529] tnum whitespace-nowrap">
                        <AnimatedNumber value={kpi.value} format={kpi.format} />
                      </p>

                      {showTrends && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
                          <span className="text-[#8C8B9B] tnum">{kpi.comparisonLabel}</span>
                          <span
                            className={`inline-flex items-center gap-1 font-semibold tnum whitespace-nowrap ${
                              kpi.trendTone === 'caution' ? 'text-[#DE6542]' : 'text-[#24A963]'
                            }`}
                          >
                            <TrendingUp className="h-3.5 w-3.5" strokeWidth={2.2} />
                            {kpi.trend}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </section>

                {/* Middle Split Grid */}
                <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#EFEFF5]">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6 px-5 py-6 md:px-7 md:py-7 border-b lg:border-b-0 lg:border-r border-[#EFEFF5]"
                  >
                    <AppointmentsChart
                      data={snapshot.recruitment}
                      onExpand={() => setExpandedPanel('recruitment')}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6 px-5 py-6 md:px-7 md:py-7"
                  >
                    <DoctorsPerformance
                      employees={allEmployees}
                      hiredCount={snapshot.hiredThisPeriod + customEmployees.length}
                      goalPercent={snapshot.goalPercent}
                      timeframeLabel={currentTfLabel}
                      onViewAll={() => setActiveTab('employees')}
                      onViewAnalytics={() => setActiveTab('analytics')}
                      onSelectEmployee={(emp) => setSelectedEmployee(emp)}
                    />
                  </motion.div>
                </section>

                {/* Bottom Split Grid */}
                <section className="grid flex-1 grid-cols-1 lg:grid-cols-12">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6 px-5 py-6 md:px-7 md:py-7 border-b lg:border-b-0 lg:border-r border-[#EFEFF5]"
                  >
                    <RevenueDistribution
                      sources={snapshot.payrollSources}
                      onExpand={() => setExpandedPanel('payroll')}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.29, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-6 px-5 py-6 md:px-7 md:py-7"
                  >
                    <DepartmentsPerformance
                      departments={snapshot.departments}
                      onViewAll={() => setAllDeptsOpen(true)}
                    />
                  </motion.div>
                </section>
              </motion.main>
            )}

            {activeTab === 'employees' && (
              <motion.main
                key="employees"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <EmployeesView
                  employees={allEmployees}
                  onSelectEmployee={(emp) => setSelectedEmployee(emp)}
                />
              </motion.main>
            )}

            {activeTab === 'schedule' && (
              <motion.main
                key="schedule"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <ScheduleView />
              </motion.main>
            )}

            {activeTab === 'payroll' && (
              <motion.main
                key="payroll"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <PayrollView sources={snapshot.payrollSources} />
              </motion.main>
            )}

            {activeTab === 'assets' && (
              <motion.main
                key="assets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <AssetsView
                  onCreateReorderAlert={(name) =>
                    handleCreateAlert({
                      title: `Reposição solicitada: ${name}`,
                      detail: 'Pedido aberto pelo painel de equipamentos.',
                      severity: 'warning',
                    })
                  }
                />
              </motion.main>
            )}

            {activeTab === 'analytics' && (
              <motion.main
                key="analytics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <AnalyticsView
                  recruitment={snapshot.recruitment}
                  departments={snapshot.departments}
                  sources={snapshot.payrollSources}
                />
              </motion.main>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <CreateAlertModal
        open={alertModalOpen}
        onClose={() => setAlertModalOpen(false)}
        unitName={selectedUnit.name}
        onSubmit={handleCreateAlert}
      />

      <AddEmployeeModal
        open={addEmployeeOpen}
        onClose={() => setAddEmployeeOpen(false)}
        onAdd={handleAddEmployee}
      />

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        employees={allEmployees}
        departments={snapshot.departments}
        onNavigate={setActiveTab}
        onSelectEmployee={setSelectedEmployee}
      />

      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />

      <AllDepartmentsModal
        open={allDeptsOpen}
        onClose={() => setAllDeptsOpen(false)}
        departments={snapshot.departments}
      />

      <ModalShell
        open={expandedPanel !== null}
        onClose={() => setExpandedPanel(null)}
        title={
          expandedPanel === 'recruitment'
            ? `Fluxo de entrevistas · ${selectedUnit.name}`
            : `Distribuição da folha · ${selectedUnit.name}`
        }
        subtitle={`Detalhamento · ${currentTfLabel}`}
        maxWidth="max-w-2xl"
      >
        {expandedPanel === 'recruitment' && (
          <AppointmentsChart data={snapshot.recruitment} onExpand={() => {}} expanded />
        )}
        {expandedPanel === 'payroll' && (
          <RevenueDistribution sources={snapshot.payrollSources} onExpand={() => {}} expanded />
        )}
      </ModalShell>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#191830] px-4 py-2 text-[13px] font-medium text-white shadow-[0_12px_32px_rgba(22,21,41,0.22)] whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
