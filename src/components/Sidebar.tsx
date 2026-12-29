import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  Calendar,
  CircleDollarSign,
  Laptop,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { CompanyUnit, NavTab } from '../data/hrData';
import { PeopleOpsLogo } from './CareOpsIcons';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  selectedUnit: CompanyUnit;
  unreadCount: number;
  onCreateAlert: () => void;
  onOpenSearch: () => void;
  onOpenAddEmployee: () => void;
  onResetDashboard: () => void;
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'dashboard', label: 'Painel', icon: LayoutGrid },
  { id: 'employees', label: 'Colaboradores', icon: Users },
  { id: 'schedule', label: 'Ponto e agenda', icon: Calendar },
  { id: 'payroll', label: 'Folha salarial', icon: CircleDollarSign },
  { id: 'assets', label: 'Equipamentos', icon: Laptop },
  { id: 'analytics', label: 'Análises', icon: BarChart3 },
];

function SidebarContent({
  activeTab,
  onTabChange,
  collapsed,
  onToggleCollapse,
  showCollapseToggle,
  onCloseMobile,
  selectedUnit,
  unreadCount,
  onCreateAlert,
  onOpenSearch,
  onOpenAddEmployee,
  onResetDashboard,
  layoutPrefix,
}: Omit<SidebarProps, 'mobileOpen'> & {
  showCollapseToggle: boolean;
  layoutPrefix: string;
}) {
  return (
    <div className="flex h-full flex-col bg-[#FCFCFE]">
      {/* Brand header */}
      <div
        className={`flex h-[68px] shrink-0 items-center border-b border-[#EFEFF5] ${
          collapsed ? 'justify-center px-3' : 'justify-between px-5'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            onResetDashboard();
            onCloseMobile();
          }}
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40 transition-opacity hover:opacity-85 cursor-pointer"
          aria-label="PeopleOps início"
        >
          <PeopleOpsLogo className="h-6 w-6 shrink-0" />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden font-display text-[17px] font-bold tracking-[-0.02em] text-[#161529] whitespace-nowrap"
              >
                PeopleOps
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {showCollapseToggle && !collapsed && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleCollapse}
            aria-label="Recolher menu"
            title="Recolher menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-[#8C8B9B] transition-colors hover:bg-[#EFEFF5] hover:text-[#161529] cursor-pointer"
          >
            <PanelLeftClose className="h-[17px] w-[17px]" strokeWidth={1.8} />
          </motion.button>
        )}

        {!showCollapseToggle && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Fechar menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-[#7D7C8E] transition-colors hover:bg-[#EFEFF5] hover:text-[#161529] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {showCollapseToggle && collapsed && (
        <div className="flex justify-center pt-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleCollapse}
            aria-label="Expandir menu"
            title="Expandir menu"
            className="flex h-9 w-9 items-center justify-center rounded-[10px] text-[#7D7C8E] transition-colors hover:bg-[#EFEFF5] hover:text-[#161529] cursor-pointer"
          >
            <PanelLeftOpen className="h-[17px] w-[17px]" strokeWidth={1.8} />
          </motion.button>
        </div>
      )}

      {/* Primary navigation */}
      <div className="flex-1 overflow-y-auto soft-scroll px-3 py-4">
        {!collapsed && (
          <p className="mb-2 px-2.5 text-[11.5px] font-medium text-[#9594A5]">
            Gestão de pessoas
          </p>
        )}

        <nav aria-label="Seções de RH" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onTabChange(item.id);
                  onCloseMobile();
                }}
                title={collapsed ? item.label : undefined}
                className={`relative flex w-full items-center rounded-[12px] py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40 ${
                  collapsed ? 'justify-center px-0' : 'gap-2.5 px-3'
                } ${
                  isActive
                    ? 'text-[#5D4BD6]'
                    : 'text-[#4D4C5E] hover:bg-[#F3F3F8] hover:text-[#161529]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${layoutPrefix}-active-pill`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[12px] bg-[#EFEBFD]"
                  />
                )}
                <span
                  className={`relative z-10 flex items-center ${
                    collapsed ? 'justify-center' : 'gap-2.5'
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#6D58F2]' : 'text-[#7B7A8B]'
                    }`}
                    strokeWidth={isActive ? 2.15 : 1.8}
                  />
                  {!collapsed && <span>{item.label}</span>}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="my-4 h-px bg-[#EFEFF5]" />

        {!collapsed && (
          <p className="mb-2 px-2.5 text-[11.5px] font-medium text-[#9594A5]">
            Atalhos
          </p>
        )}

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              onOpenSearch();
              onCloseMobile();
            }}
            title={collapsed ? 'Busca rápida' : undefined}
            className={`flex w-full items-center rounded-[12px] py-2 text-[13.5px] font-medium text-[#4D4C5E] transition-colors hover:bg-[#F3F3F8] hover:text-[#161529] cursor-pointer ${
              collapsed ? 'justify-center px-0' : 'justify-between px-3'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Search className="h-[17px] w-[17px] shrink-0 text-[#7B7A8B]" strokeWidth={1.8} />
              {!collapsed && <span>Buscar</span>}
            </span>
            {!collapsed && (
              <span className="text-[11px] font-medium text-[#9B9AAA] tnum">⌘K</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenAddEmployee();
              onCloseMobile();
            }}
            title={collapsed ? 'Adicionar colaborador' : undefined}
            className={`flex w-full items-center rounded-[12px] py-2 text-[13.5px] font-medium text-[#4D4C5E] transition-colors hover:bg-[#F3F3F8] hover:text-[#161529] cursor-pointer ${
              collapsed ? 'justify-center px-0' : 'gap-2.5 px-3'
            }`}
          >
            <UserPlus className="h-[17px] w-[17px] shrink-0 text-[#7B7A8B]" strokeWidth={1.8} />
            {!collapsed && <span>Adicionar colaborador</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              onCreateAlert();
              onCloseMobile();
            }}
            title={collapsed ? 'Alertas' : undefined}
            className={`flex w-full items-center rounded-[12px] py-2 text-[13.5px] font-medium text-[#4D4C5E] transition-colors hover:bg-[#F3F3F8] hover:text-[#161529] cursor-pointer ${
              collapsed ? 'justify-center px-0' : 'justify-between px-3'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Bell className="h-[17px] w-[17px] shrink-0 text-[#7B7A8B]" strokeWidth={1.8} />
              {!collapsed && <span>Alertas</span>}
            </span>
            {!collapsed && unreadCount > 0 && (
              <span className="text-[12px] font-semibold text-[#6D58F2] tnum">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Bottom CTA & Unit Summary */}
      <div className="shrink-0 border-t border-[#EFEFF5] p-3 space-y-3">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onCreateAlert();
            onCloseMobile();
          }}
          title={collapsed ? 'Criar alerta' : undefined}
          className={`flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#191830] py-2.5 text-[13.5px] font-medium text-white shadow-[0_6px_16px_rgba(25,24,48,0.14)] transition-colors hover:bg-[#262447] whitespace-nowrap cursor-pointer ${
            collapsed ? 'px-0' : 'px-4'
          }`}
        >
          <Plus className="h-4 w-4 shrink-0" strokeWidth={2.2} />
          {!collapsed && <span>Criar alerta</span>}
        </motion.button>

        {!collapsed && (
          <div className="rounded-[14px] border border-[#EFEFF5] bg-white px-3 py-2.5">
            <p className="truncate text-[13px] font-semibold text-[#161529]">
              {selectedUnit.name}
            </p>
            <p className="mt-0.5 truncate text-[11.5px] text-[#8C8B9B] tnum">
              {selectedUnit.teams} times · {selectedUnit.activeStaff} pessoas
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Sidebar(props: SidebarProps) {
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: props.collapsed ? 78 : 248 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="hidden lg:block shrink-0 sticky top-0 h-screen border-r border-[#EFEFF5] overflow-hidden z-30"
      >
        <SidebarContent
          {...props}
          showCollapseToggle
          layoutPrefix="desktop-sidebar"
        />
      </motion.aside>

      <AnimatePresence>
        {props.mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={props.onCloseMobile}
              className="absolute inset-0 bg-[#161529]/30 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              className="relative z-10 h-full w-[264px] max-w-[82vw] border-r border-[#EFEFF5] shadow-[0_24px_60px_rgba(22,21,41,0.18)]"
            >
              <SidebarContent
                {...props}
                collapsed={false}
                showCollapseToggle={false}
                layoutPrefix="mobile-sidebar"
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
