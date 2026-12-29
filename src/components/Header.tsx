import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Building2,
  Check,
  ChevronDown,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  User,
} from 'lucide-react';
import { AlertNotification, CompanyUnit } from '../data/hrData';
import { PeopleOpsLogo } from './CareOpsIcons';

interface HeaderProps {
  units: CompanyUnit[];
  selectedUnit: CompanyUnit;
  onSelectUnit: (unit: CompanyUnit) => void;
  onOpenAddEmployee: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  notifications: AlertNotification[];
  onMarkAllRead: () => void;
  onDismissNotification: (id: string) => void;
  onResetDashboard: () => void;
}

export function Header({
  units,
  selectedUnit,
  onSelectUnit,
  onOpenAddEmployee,
  onOpenSearch,
  onOpenMobileMenu,
  notifications,
  onMarkAllRead,
  onDismissNotification,
  onResetDashboard,
}: HeaderProps) {
  const [unitOpen, setUnitOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unitRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (unitRef.current && !unitRef.current.contains(e.target as Node)) {
        setUnitOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-[#EFEFF5] bg-white/95 backdrop-blur-sm px-5 md:px-7">
      {/* Left: Mobile menu + Unit selector + Add unit */}
      <div className="flex min-w-0 items-center gap-3 md:gap-5">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ECECF2] bg-white text-[#2F2E41] transition-colors hover:bg-[#F6F6FA] lg:hidden cursor-pointer"
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={1.9} />
        </button>

        <button
          type="button"
          onClick={onResetDashboard}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40 transition-opacity hover:opacity-85 lg:hidden cursor-pointer"
          aria-label="PeopleOps início"
        >
          <PeopleOpsLogo className="h-6 w-6" />
          <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#161529]">
            PeopleOps
          </span>
        </button>

        <span className="hidden h-6 w-px bg-[#EFEFF5] sm:block lg:hidden" aria-hidden="true" />

        {/* Unit dropdown */}
        <div ref={unitRef} className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => {
              setUnitOpen((v) => !v);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[14px] font-medium text-[#1E1D31] transition-colors hover:bg-[#F6F6FA] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
          >
            <Building2 className="h-4 w-4 text-[#4C4B5E]" strokeWidth={1.9} />
            <span>{selectedUnit.name}</span>
            <motion.span
              animate={{ rotate: unitOpen ? 180 : 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center"
            >
              <ChevronDown className="h-4 w-4 text-[#7C7B8C]" strokeWidth={1.9} />
            </motion.span>
          </button>

          <AnimatePresence>
            {unitOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#ECECF2] bg-white p-1.5 shadow-[0_14px_40px_rgba(22,21,41,0.09)]"
              >
                {units.map((unit) => {
                  const isActive = unit.id === selectedUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => {
                        onSelectUnit(unit);
                        setUnitOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#F3F1FF] text-[#161529]' : 'hover:bg-[#F7F8FA] text-[#353447]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-semibold">{unit.name}</p>
                        <p className="truncate text-[11.5px] text-[#8C8B9B]">
                          {unit.city} · {unit.teams} times
                        </p>
                      </div>
                      {isActive && <Check className="h-4 w-4 shrink-0 text-[#6D58F2]" strokeWidth={2.4} />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="hidden h-6 w-px bg-[#EFEFF5] lg:block" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenAddEmployee}
          className="hidden items-center gap-1.5 rounded-xl px-2.5 py-2 text-[14px] font-medium text-[#5A596D] transition-colors hover:bg-[#F6F6FA] hover:text-[#161529] whitespace-nowrap lg:flex cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Adicionar colaborador</span>
        </button>
      </div>

      {/* Right: Search, Bell notifications, Profile */}
      <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenSearch}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF2] bg-white text-[#2F2E41] transition-colors hover:border-[#DCDCE8] hover:bg-[#FAFAFD] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
          aria-label="Buscar no painel"
          title="Buscar (⌘K)"
        >
          <Search className="h-[18px] w-[18px]" strokeWidth={1.85} />
        </motion.button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setNotifOpen((v) => !v);
              setUnitOpen(false);
              setProfileOpen(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF2] bg-white text-[#2F2E41] transition-colors hover:border-[#DCDCE8] hover:bg-[#FAFAFD] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
            aria-label="Notificações"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.85} />
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  key={unreadCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#7761F2] px-1 text-[10.5px] font-bold leading-none text-white ring-2 ring-white tnum"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-2xl border border-[#ECECF2] bg-white shadow-[0_18px_46px_rgba(22,21,41,0.11)] overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[#EFEFF5] px-4 py-3">
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#161529]">Alertas e avisos</h3>
                    <p className="text-[12px] text-[#8C8B9B]">
                      {unreadCount > 0 ? `${unreadCount} não lidos` : 'Tudo em dia'}
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-[12px] font-medium text-[#6D58F2] hover:text-[#5642D9] cursor-pointer whitespace-nowrap"
                    >
                      Marcar lidos
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto soft-scroll divide-y divide-[#F3F3F8]">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-[13px] text-[#8C8B9B]">
                      Nenhum alerta ativo para {selectedUnit.name}.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#FAFAFD] ${
                          n.read ? 'opacity-65' : ''
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[11px] font-medium ${
                                n.severity === 'urgent'
                                  ? 'text-[#DC4E4E]'
                                  : n.severity === 'warning'
                                  ? 'text-[#D67A34]'
                                  : 'text-[#6D58F2]'
                              }`}
                            >
                              {n.severity === 'urgent'
                                ? 'Urgente'
                                : n.severity === 'warning'
                                ? 'Atenção'
                                : 'Aviso'}
                            </span>
                            <span className="text-[#D4D3E0]" aria-hidden="true">·</span>
                            <span className="text-[11px] text-[#8C8B9B] tnum">{n.time}</span>
                          </div>
                          <p className="mt-0.5 text-[13px] font-medium text-[#161529]">{n.title}</p>
                          <p className="mt-0.5 text-[12px] text-[#6E6D7F]">{n.detail}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDismissNotification(n.id)}
                          className="shrink-0 rounded-lg px-2 py-1 text-[11px] font-medium text-[#8C8B9B] hover:bg-[#EFEFF5] hover:text-[#161529] transition-colors cursor-pointer"
                        >
                          Limpar
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="hidden h-7 w-px bg-[#EFEFF5] md:block" aria-hidden="true" />

        {/* Profile menu */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setUnitOpen(false);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 transition-colors hover:bg-[#F6F6FA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D58F2]/40"
          >
            <div className="h-9 w-9 overflow-hidden rounded-[11px] bg-[#E8E6F2] shrink-0 ring-1 ring-black/5">
              <img
                src="/assets/avatars/alice.png"
                alt="Alice H."
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden text-left leading-tight md:block">
              <p className="text-[13.5px] font-semibold text-[#161529] whitespace-nowrap">Alice H.</p>
              <p className="text-[12px] text-[#8C8B9B] whitespace-nowrap">Diretora de RH</p>
            </div>
            <motion.span
              animate={{ rotate: profileOpen ? 180 : 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden items-center md:flex ml-1"
            >
              <ChevronDown className="h-4 w-4 text-[#7C7B8C]" strokeWidth={1.9} />
            </motion.span>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-[#ECECF2] bg-white p-1.5 shadow-[0_14px_40px_rgba(22,21,41,0.09)]"
              >
                <div className="border-b border-[#F2F2F7] px-3 py-2">
                  <p className="text-[13px] font-semibold text-[#161529]">Alice Henderson</p>
                  <p className="text-[11.5px] text-[#8C8B9B]">alice@peopleops.com.br</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#353447] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <User className="h-4 w-4 text-[#7C7B8C]" />
                  <span>Meu perfil</span>
                </button>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#353447] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Settings className="h-4 w-4 text-[#7C7B8C]" />
                  <span>Configurações</span>
                </button>
                <div className="my-1 h-px bg-[#F2F2F7]" />
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#D65050] hover:bg-[#FFF5F5] cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sair</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
