'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  CustomerProfile,
  ItemRequest,
  LiveAlert,
  ShopResponse,
} from '../shared/locations.ts';

const CUSTOMER_STORAGE_KEY = 'easybazaar_customer_id';

interface StoreContextValue {
  customers: CustomerProfile[];
  requests: ItemRequest[];
  responses: ShopResponse[];
  alerts: LiveAlert[];
  unreadCount: number;
  alertsOpen: boolean;
  setAlertsOpen: (open: boolean) => void;
  clearUnread: () => void;
  liveToast: LiveAlert | null;
  dismissToast: () => void;
  loading: boolean;
  currentCustomer: CustomerProfile | null;
  browserPerm: NotificationPermission | 'unsupported';
  enableBrowserNotifications: () => Promise<void>;
  saveCustomer: (data: { name: string; phone: string; locationCode: string }) => Promise<CustomerProfile>;
  submitRequest: (data: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    locationCode: string;
    imageUrl: string;
    quantity: number;
    description: string;
  }) => Promise<ItemRequest>;
  approveRequest: (requestId: string) => Promise<ItemRequest>;
  rejectRequest: (requestId: string, reason: string) => Promise<ItemRequest>;
  submitResponse: (
    requestId: string,
    data: {
      shopName: string;
      shopPhone: string;
      locationCode: string;
      hasItem: boolean;
      price: string;
      readyTime: string;
      answerNote: string;
    }
  ) => Promise<ShopResponse>;
  acceptResponse: (requestId: string, responseId: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function playNotificationBeep() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio context restrictions before user gesture
  }
}

export function getRouteForTargetPage(
  targetPage: LiveAlert['targetPage'],
  requestId?: string | null,
  customerId?: string | null
): string {
  if (targetPage === 'customer' && customerId) {
    const base = `/customer/${encodeURIComponent(customerId)}`;
    return requestId ? `${base}?requestId=${encodeURIComponent(requestId)}` : base;
  }

  const base =
    targetPage === 'register'
      ? '/'
      : targetPage === 'request'
      ? '/request'
      : targetPage === 'progress' || targetPage === 'customer'
      ? '/progress'
      : targetPage === 'respond'
      ? '/respond'
      : '/admin';

  if (requestId && (targetPage === 'progress' || targetPage === 'respond' || targetPage === 'customer')) {
    return `${base}?requestId=${encodeURIComponent(requestId)}`;
  }
  return base;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [requests, setRequests] = useState<ItemRequest[]>([]);
  const [responses, setResponses] = useState<ShopResponse[]>([]);
  const [alerts, setAlerts] = useState<LiveAlert[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [liveToast, setLiveToast] = useState<LiveAlert | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedCustomerId, setSavedCustomerId] = useState<string | null>(null);
  const [browserPerm, setBrowserPerm] = useState<NotificationPermission | 'unsupported'>('unsupported');

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSavedCustomerId(localStorage.getItem(CUSTOMER_STORAGE_KEY));
    if (typeof Notification !== 'undefined') {
      setBrowserPerm(Notification.permission);
    }
  }, []);

  function pushLiveAlert(alert: LiveAlert) {
    setAlerts((prev) => {
      if (prev.some((a) => a.id === alert.id)) return prev;
      return [alert, ...prev].slice(0, 30);
    });
    setUnreadCount((c) => c + 1);
    setLiveToast(alert);
    playNotificationBeep();

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setLiveToast(null);
    }, 8000);

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification(alert.title, { body: alert.message });
    }
  }

  useEffect(() => {
    let active = true;
    let ws: WebSocket | null = null;
    let reconnectTimer: number | null = null;
    let attempt = 0;

    async function fetchInitial() {
      try {
        const res = await fetch('/api/state');
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        setCustomers(data.customers ?? []);
        setRequests(data.requests ?? []);
        setResponses(data.responses ?? []);
        setAlerts(data.alerts ?? []);
      } finally {
        if (active) setLoading(false);
      }
    }

    function connectWs() {
      if (!active) return;
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      ws = new WebSocket(`${protocol}//${window.location.host}/ws`);

      ws.onopen = () => {
        attempt = 0;
      };

      ws.onmessage = (msg) => {
        try {
          const { event, payload } = JSON.parse(msg.data);
          if (event === 'state:sync') {
            setCustomers(payload.customers ?? []);
            setRequests(payload.requests ?? []);
            setResponses(payload.responses ?? []);
            setAlerts(payload.alerts ?? []);
            setLoading(false);
          } else if (event === 'customer:registered') {
            const cust = payload as CustomerProfile;
            setCustomers((prev) => {
              const idx = prev.findIndex((c) => c.id === cust.id);
              if (idx >= 0) {
                const copy = [...prev];
                copy[idx] = cust;
                return copy;
              }
              return [cust, ...prev];
            });
          } else if (event === 'request:created') {
            const { request, alert } = payload as { request: ItemRequest; alert: LiveAlert };
            setRequests((prev) => (prev.some((r) => r.id === request.id) ? prev : [request, ...prev]));
            if (alert) pushLiveAlert(alert);
          } else if (event === 'request:approved' || event === 'request:rejected') {
            const { request, alert } = payload as { request: ItemRequest; alert: LiveAlert };
            setRequests((prev) => prev.map((r) => (r.id === request.id ? request : r)));
            if (alert) pushLiveAlert(alert);
          } else if (event === 'response:added') {
            const { response, alert } = payload as { response: ShopResponse; alert: LiveAlert };
            setResponses((prev) => (prev.some((r) => r.id === response.id) ? prev : [response, ...prev]));
            if (alert) pushLiveAlert(alert);
          } else if (event === 'response:accepted') {
            const { request, response, alert } = payload as {
              request: ItemRequest;
              response: ShopResponse;
              alert: LiveAlert;
            };
            setRequests((prev) => prev.map((r) => (r.id === request.id ? request : r)));
            setResponses((prev) =>
              prev.map((r) =>
                r.requestId === request.id ? { ...r, accepted: r.id === response.id } : r
              )
            );
            if (alert) pushLiveAlert(alert);
          }
        } catch {
          // Ignore malformed WebSocket packet
        }
      };

      ws.onclose = () => {
        if (!active) return;
        const delay = Math.min(10000, 1000 * Math.pow(1.5, attempt));
        attempt += 1;
        reconnectTimer = window.setTimeout(connectWs, delay);
      };
    }

    fetchInitial();
    connectWs();

    return () => {
      active = false;
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (ws) ws.close();
    };
  }, []);

  const currentCustomer =
    customers.find((c) => c.id === savedCustomerId) ?? customers[0] ?? null;

  async function saveCustomer(data: { name: string; phone: string; locationCode: string }) {
    const res = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not save details.');
    localStorage.setItem(CUSTOMER_STORAGE_KEY, body.id);
    setSavedCustomerId(body.id);
    return body as CustomerProfile;
  }

  async function submitRequest(data: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    locationCode: string;
    imageUrl: string;
    quantity: number;
    description: string;
  }) {
    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not send request.');
    return body as ItemRequest;
  }

  async function approveRequest(requestId: string) {
    const res = await fetch(`/api/requests/${encodeURIComponent(requestId)}/approve`, {
      method: 'POST',
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not approve request.');
    return body as ItemRequest;
  }

  async function rejectRequest(requestId: string, reason: string) {
    const res = await fetch(`/api/requests/${encodeURIComponent(requestId)}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not update request.');
    return body as ItemRequest;
  }

  async function submitResponse(
    requestId: string,
    data: {
      shopName: string;
      shopPhone: string;
      locationCode: string;
      hasItem: boolean;
      price: string;
      readyTime: string;
      answerNote: string;
    }
  ) {
    const res = await fetch(`/api/requests/${encodeURIComponent(requestId)}/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not send reply.');
    return body as ShopResponse;
  }

  async function acceptResponse(requestId: string, responseId: string) {
    const res = await fetch(
      `/api/requests/${encodeURIComponent(requestId)}/accept/${encodeURIComponent(responseId)}`,
      { method: 'POST' }
    );
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Could not accept shop.');
  }

  async function enableBrowserNotifications() {
    if (typeof Notification === 'undefined') return;
    const perm = await Notification.requestPermission();
    setBrowserPerm(perm);
  }

  return (
    <StoreContext.Provider
      value={{
        customers,
        requests,
        responses,
        alerts,
        unreadCount,
        alertsOpen,
        setAlertsOpen,
        clearUnread: () => setUnreadCount(0),
        liveToast,
        dismissToast: () => setLiveToast(null),
        loading,
        currentCustomer,
        browserPerm,
        enableBrowserNotifications,
        saveCustomer,
        submitRequest,
        approveRequest,
        rejectRequest,
        submitResponse,
        acceptResponse,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
