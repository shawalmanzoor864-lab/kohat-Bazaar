'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  UserPlus,
  Camera,
  ListChecks,
  MessageSquareReply,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getRouteForTargetPage, useStore } from '../context/StoreContext.tsx';
import { AlertsDrawer } from './AlertsDrawer.tsx';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    alerts,
    unreadCount,
    alertsOpen,
    setAlertsOpen,
    clearUnread,
    liveToast,
    dismissToast,
    browserPerm,
    enableBrowserNotifications,
  } = useStore();

  const navItems = [
    { href: '/', label: 'Register', shortLabel: 'Register', icon: UserPlus },
    { href: '/request', label: 'Send Request', shortLabel: 'Request', icon: Camera },
    { href: '/progress', label: 'Progress', shortLabel: 'Progress', icon: ListChecks },
    { href: '/respond', label: 'Shop Reply', shortLabel: 'Reply', icon: MessageSquareReply },
    { href: '/admin', label: 'Admin', shortLabel: 'Admin', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-stone-900 flex flex-col pb-20 md:pb-12">
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            EasyBazaar
          </Link>

          <nav aria-label="Main pages" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === '/progress' && pathname.startsWith('/customer/')) ||
                (item.href === '/admin' && pathname.startsWith('/admin/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 text-base font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-emerald-700 text-stone-900 font-semibold'
                      : 'border-transparent text-stone-600 hover:text-stone-900 hover:border-stone-300'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setAlertsOpen(true);
                clearUnread();
              }}
              className="min-h-[42px] px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="tabular-nums">
                {unreadCount > 0 ? `Alerts (${unreadCount})` : 'Alerts'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {children}
      </main>

      <nav
        aria-label="Mobile page navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white border-t border-stone-200 grid grid-cols-5 items-center"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href === '/progress' && pathname.startsWith('/customer/')) ||
            (item.href === '/admin' && pathname.startsWith('/admin/'));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`h-full flex flex-col items-center justify-center gap-1 ${
                isActive ? 'text-emerald-700 font-bold' : 'text-stone-500 font-medium'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] leading-none whitespace-nowrap">{item.shortLabel}</span>
            </Link>
          );
        })}
      </nav>

      {liveToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-40 bg-stone-900 text-white rounded-lg p-4 border border-stone-700 flex items-start justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-bold text-white">{liveToast.title}</p>
            <p className="text-sm text-stone-300 mt-0.5">{liveToast.message}</p>
            <button
              type="button"
              onClick={() => {
                router.push(
                  getRouteForTargetPage(
                    liveToast.targetPage,
                    liveToast.requestId,
                    liveToast.customerId
                  )
                );
                dismissToast();
                clearUnread();
              }}
              className="mt-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
            >
              Open Now
            </button>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={dismissToast}
            className="w-8 h-8 rounded-md hover:bg-stone-800 flex items-center justify-center text-stone-400 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <AlertsDrawer
        open={alertsOpen}
        alerts={alerts}
        onClose={() => setAlertsOpen(false)}
        onNavigateAlert={(alert) => {
          router.push(
            getRouteForTargetPage(alert.targetPage, alert.requestId, alert.customerId)
          );
        }}
        onEnableBrowserNotifications={enableBrowserNotifications}
        browserPerm={browserPerm}
      />
    </div>
  );
}
