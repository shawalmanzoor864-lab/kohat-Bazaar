'use client';

import { Bell, X } from 'lucide-react';
import type { LiveAlert } from '../shared/locations.ts';

interface AlertsDrawerProps {
  open: boolean;
  alerts: LiveAlert[];
  onClose: () => void;
  onNavigateAlert: (alert: LiveAlert) => void;
  onEnableBrowserNotifications: () => void;
  browserPerm: NotificationPermission | 'unsupported';
}

export function AlertsDrawer({
  open,
  alerts,
  onClose,
  onNavigateAlert,
  onEnableBrowserNotifications,
  browserPerm,
}: AlertsDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40">
      <div className="w-full max-w-md bg-white h-full border-l border-stone-200 flex flex-col">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg font-bold text-stone-900">Live Order Updates</h2>
          </div>
          <button
            type="button"
            aria-label="Close updates"
            onClick={onClose}
            className="w-11 h-11 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {browserPerm === 'default' && (
          <div className="p-4 bg-[#F7F6F2] border-b border-stone-200 flex items-center justify-between gap-3">
            <p className="text-sm text-stone-800">
              Show a popup when a new order or reply arrives?
            </p>
            <button
              type="button"
              onClick={onEnableBrowserNotifications}
              className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Allow Popups
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto divide-y divide-stone-200">
          {alerts.length === 0 ? (
            <div className="p-8 text-center text-stone-500 text-sm">
              No updates yet. New orders and replies appear here right away.
            </div>
          ) : (
            alerts.map((alert) => (
              <button
                key={alert.id}
                type="button"
                onClick={() => {
                  onNavigateAlert(alert);
                  onClose();
                }}
                className="w-full p-5 text-left hover:bg-[#F7F6F2] transition-colors block cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-semibold text-sm text-stone-900">{alert.title}</p>
                  <span className="text-xs font-mono text-stone-400 shrink-0 tabular-nums">
                    {new Date(alert.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-sm text-stone-600 mt-1">{alert.message}</p>
                <p className="text-xs font-semibold text-emerald-700 mt-2">
                  Open {alert.requestId}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
