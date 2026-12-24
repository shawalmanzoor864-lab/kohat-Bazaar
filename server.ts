import express from 'express';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import next from 'next';
import { WebSocketServer, WebSocket } from 'ws';
import {
  calculateDistanceKm,
  getLocationByCode,
  getPublicAreaLabel,
  normalizeLocationCode,
  type CustomerProfile,
  type ItemRequest,
  type LiveAlert,
  type ShopResponse,
} from './src/shared/locations.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '.data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

interface StoreState {
  customers: CustomerProfile[];
  requests: ItemRequest[];
  responses: ShopResponse[];
  alerts: LiveAlert[];
}

function createInitialSeedState(): StoreState {
  const now = Date.now();
  const c1: CustomerProfile = {
    id: 'cust-101',
    name: 'Bilal Ahmed',
    phone: '+92 300 1234567',
    locationCode: '1.1',
    createdAt: new Date(now - 3600_000 * 3).toISOString(),
  };

  const c2: CustomerProfile = {
    id: 'cust-102',
    name: 'Fatima Bibi',
    phone: '+92 321 7654321',
    locationCode: '2.1',
    createdAt: new Date(now - 3600_000 * 2).toISOString(),
  };

  const req1Id = 'REQ-1001';
  const req2Id = 'REQ-1002';

  const req1AreaLabel = getPublicAreaLabel('1.1');
  const req1Message =
    `New Item Needed in ${req1AreaLabel}\n` +
    `Item: Fresh tomatoes, green chilies, and onions (2 kg basket)\n` +
    `Quantity: 2\n` +
    `Reply here with your price & ready time: /respond?requestId=${req1Id}`;

  const req1: ItemRequest = {
    id: req1Id,
    customerId: c1.id,
    customerName: c1.name,
    customerPhone: c1.phone,
    locationCode: '1.1',
    imageUrl: '/images/sample_fresh_groceries_1796654567613.jpg',
    quantity: 2,
    description: 'Need fresh red tomatoes, green chilies, and onions like this photo. Are they fresh today and ready in 20 minutes?',
    status: 'approved',
    adminNote: 'Approved and sent to KDA Shops Group.',
    respondLink: `/respond?requestId=${req1Id}`,
    whatsappMessage: req1Message,
    whatsappShareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(req1Message)}`,
    createdAt: new Date(now - 3600_000).toISOString(),
    approvedAt: new Date(now - 3000_000).toISOString(),
    acceptedResponseId: null,
  };

  const req2: ItemRequest = {
    id: req2Id,
    customerId: c2.id,
    customerName: c2.name,
    customerPhone: c2.phone,
    locationCode: '2.1',
    imageUrl: '/images/sample_brass_valve_1796654568086.jpg',
    quantity: 1,
    description: 'Need this 1/2 inch brass water pipe valve for kitchen sink. Please tell me if it is heavy brass and your price.',
    status: 'pending_admin',
    adminNote: '',
    respondLink: `/respond?requestId=${req2Id}`,
    whatsappMessage: '',
    whatsappShareUrl: '',
    createdAt: new Date(now - 600_000).toISOString(),
    approvedAt: null,
    acceptedResponseId: null,
  };

  const resp1: ShopResponse = {
    id: 'resp-1',
    requestId: req1Id,
    shopName: 'KDA Fresh Mart',
    shopPhone: '+92 300 4112201',
    locationCode: '1.4',
    hasItem: true,
    price: 'Rs. 420 total',
    readyTime: '15 mins',
    answerNote: 'Yes, picked fresh this morning! Packed and ready for pickup at KDA Market.',
    distanceKm: calculateDistanceKm('1.1', '1.4'),
    createdAt: new Date(now - 2400_000).toISOString(),
    accepted: false,
  };

  const resp2: ShopResponse = {
    id: 'resp-2',
    requestId: req1Id,
    shopName: 'Ghanta Ghar Daily Needs',
    shopPhone: '+92 321 8840123',
    locationCode: '3.1',
    hasItem: true,
    price: 'Rs. 390 total',
    readyTime: '30 mins',
    answerNote: 'We have fresh red tomatoes and chilies in stock. Come to shop #14.',
    distanceKm: calculateDistanceKm('1.1', '3.1'),
    createdAt: new Date(now - 1800_000).toISOString(),
    accepted: false,
  };

  const initialAlerts: LiveAlert[] = [
    {
      id: 'alert-seed-2',
      type: 'new_request',
      title: 'New Order Waiting for Admin Check',
      message: `Fatima Bibi (${getPublicAreaLabel('2.1')}) asked for 1 brass water pipe valve.`,
      requestId: req2Id,
      customerId: c2.id,
      targetPage: 'admin',
      createdAt: req2.createdAt,
    },
    {
      id: 'alert-seed-1',
      type: 'new_response',
      title: '2 Shops Answered Your Request',
      message: `KDA Fresh Mart (${resp1.distanceKm.toFixed(1)} km) and Ghanta Ghar Daily Needs (${resp2.distanceKm.toFixed(1)} km) replied with prices.`,
      requestId: req1Id,
      customerId: c1.id,
      targetPage: 'customer',
      createdAt: resp2.createdAt,
    },
  ];

  return {
    customers: [c1, c2],
    requests: [req2, req1],
    responses: [resp1, resp2],
    alerts: initialAlerts,
  };
}

function stripPublicCodesFromText(text: string): string {
  return String(text ?? '')
    .replace(/\s*\(LOC-\d+\)/g, '')
    .replace(/\bLOC-\d+\b/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function normalizeStore(parsed: StoreState): StoreState {
  const customers = (parsed.customers ?? []).map((c) => ({
    ...c,
    locationCode: normalizeLocationCode(c.locationCode),
  }));

  const requests = (parsed.requests ?? []).map((r) => {
    const locationCode = normalizeLocationCode(r.locationCode);
    const areaLabel = getPublicAreaLabel(locationCode);
    const cleanedMsg = r.whatsappMessage
      ? stripPublicCodesFromText(
          r.whatsappMessage.replace(/North Market/g, areaLabel).replace(/Central Station/g, areaLabel)
        )
      : '';
    const cleanedNote = r.adminNote
      ? r.adminNote
          .replace('North Market Shops Group', getLocationByCode(locationCode).whatsappChannel)
          .replace('Central Station Shops Group', getLocationByCode(locationCode).whatsappChannel)
      : '';
    return {
      ...r,
      locationCode,
      imageUrl: r.imageUrl?.startsWith('/src/assets/images/')
        ? r.imageUrl.replace('/src/assets/images/', '/images/')
        : r.imageUrl,
      respondLink: r.respondLink?.startsWith('/?page=respond')
        ? r.respondLink.replace('/?page=respond&', '/respond?')
        : r.respondLink,
      whatsappMessage: cleanedMsg,
      whatsappShareUrl: cleanedMsg
        ? `https://api.whatsapp.com/send?text=${encodeURIComponent(cleanedMsg)}`
        : r.whatsappShareUrl,
      adminNote: cleanedNote,
    };
  });

  const requestMap = new Map(requests.map((r) => [r.id, r]));

  const responses = (parsed.responses ?? []).map((resp) => {
    const locationCode = normalizeLocationCode(resp.locationCode);
    const req = requestMap.get(resp.requestId);
    const distanceKm = req ? calculateDistanceKm(req.locationCode, locationCode) : resp.distanceKm;
    return {
      ...resp,
      locationCode,
      distanceKm,
    };
  });

  const alerts = (parsed.alerts ?? []).map((a) => {
    const req = requestMap.get(a.requestId);
    return {
      ...a,
      customerId: a.customerId ?? req?.customerId,
      message: stripPublicCodesFromText(a.message),
      targetPage: (a.targetPage as string) === 'track' ? 'progress' : a.targetPage,
    };
  }) as LiveAlert[];

  return {
    customers,
    requests,
    responses,
    alerts,
  };
}

function loadStore(): StoreState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as StoreState;
      if (Array.isArray(parsed.customers) && Array.isArray(parsed.requests) && Array.isArray(parsed.responses)) {
        const normalized = normalizeStore(parsed);
        saveStore(normalized);
        return normalized;
      }
    }
  } catch (err) {
    console.error('Failed to read store, using initial seed:', err);
  }
  const seed = createInitialSeedState();
  saveStore(seed);
  return seed;
}

function saveStore(state: StoreState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save store:', err);
  }
}

const store: StoreState = loadStore();

function getPublicOrigin(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

async function startServer() {
  const isDev = process.argv.includes('--dev') || process.env.NODE_ENV === 'development';
  const nextApp = next({
    dev: isDev,
    hostname: '0.0.0.0',
    port: 3000,
  });
  const handle = nextApp.getRequestHandler();

  await nextApp.prepare();

  const app = express();
  app.set('trust proxy', true);
  app.use('/api', express.json({ limit: '10mb' }));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    if (req.url && req.url.startsWith('/ws')) {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit('connection', ws, req);
      });
    }
  });

  function broadcastEvent(event: string, payload: unknown) {
    const packet = JSON.stringify({ event, payload });
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(packet);
      }
    }
  }

  wss.on('connection', (ws) => {
    ws.send(
      JSON.stringify({
        event: 'state:sync',
        payload: store,
      })
    );
  });

  app.get('/api/state', (_req, res) => {
    res.json(store);
  });

  app.get('/api/customers/:id', (req, res) => {
    const customer = store.customers.find((c) => c.id === req.params.id);
    if (!customer) {
      res.status(404).json({ error: 'Customer account not found.' });
      return;
    }
    const customerRequests = store.requests.filter((r) => r.customerId === customer.id);
    const requestIds = new Set(customerRequests.map((r) => r.id));
    const customerResponses = store.responses.filter((resp) => requestIds.has(resp.requestId));
    res.json({
      customer,
      requests: customerRequests,
      responses: customerResponses,
    });
  });

  app.post('/api/customers', (req, res) => {
    const name = String(req.body?.name ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const locationCode = normalizeLocationCode(String(req.body?.locationCode ?? ''));

    if (!name || !phone || !locationCode) {
      res.status(400).json({ error: 'Please enter your name, phone number, and location.' });
      return;
    }

    const existingIndex = store.customers.findIndex((c) => c.phone === phone);
    let customer: CustomerProfile;

    if (existingIndex >= 0) {
      customer = {
        ...store.customers[existingIndex],
        name,
        locationCode,
      };
      store.customers[existingIndex] = customer;
    } else {
      customer = {
        id: `cust-${Date.now()}`,
        name,
        phone,
        locationCode,
        createdAt: new Date().toISOString(),
      };
      store.customers.unshift(customer);
    }

    saveStore(store);
    broadcastEvent('customer:registered', customer);
    res.status(201).json(customer);
  });

  app.post('/api/requests', (req, res) => {
    const customerId = String(req.body?.customerId ?? '').trim();
    const customerName = String(req.body?.customerName ?? '').trim();
    const customerPhone = String(req.body?.customerPhone ?? '').trim();
    const locationCode = String(req.body?.locationCode ?? '').trim();
    const imageUrl = String(req.body?.imageUrl ?? '').trim();
    const quantity = Math.max(1, Number(req.body?.quantity) || 1);
    const description = String(req.body?.description ?? '').trim();

    if (!customerName || !customerPhone || !locationCode || !description) {
      res.status(400).json({ error: 'Please fill in your details, item description, and quantity.' });
      return;
    }

    const id = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const respondLink = `/respond?requestId=${id}`;
    const loc = getLocationByCode(locationCode);
    const areaLabel = getPublicAreaLabel(loc.code);

    const newRequest: ItemRequest = {
      id,
      customerId: customerId || `cust-${Date.now()}`,
      customerName,
      customerPhone,
      locationCode: loc.code,
      imageUrl: imageUrl || '',
      quantity,
      description,
      status: 'pending_admin',
      adminNote: '',
      respondLink,
      whatsappMessage: '',
      whatsappShareUrl: '',
      createdAt: new Date().toISOString(),
      approvedAt: null,
      acceptedResponseId: null,
    };

    const alert: LiveAlert = {
      id: `alert-${Date.now()}`,
      type: 'new_request',
      title: 'New Customer Order Arrived',
      message: `${customerName} (${areaLabel}) asked for: ${description.slice(0, 65)}`,
      requestId: id,
      customerId: newRequest.customerId,
      targetPage: 'admin',
      createdAt: new Date().toISOString(),
    };

    store.requests.unshift(newRequest);
    store.alerts.unshift(alert);
    store.alerts = store.alerts.slice(0, 30);
    saveStore(store);

    broadcastEvent('request:created', { request: newRequest, alert });
    res.status(201).json(newRequest);
  });

  app.post('/api/requests/:id/approve', (req, res) => {
    const { id } = req.params;
    const item = store.requests.find((r) => r.id === id);
    if (!item) {
      res.status(404).json({ error: 'Request not found.' });
      return;
    }

    const origin = getPublicOrigin(req);
    const fullRespondUrl = `${origin}/respond?requestId=${item.id}`;
    const loc = getLocationByCode(item.locationCode);
    const areaLabel = getPublicAreaLabel(loc.code);

    const whatsappMessage =
      `Item Needed in ${areaLabel}\n` +
      `Quantity: ${item.quantity}\n` +
      `Details: ${item.description}\n` +
      `Reply with price & ready time here:\n${fullRespondUrl}`;

    const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappMessage)}`;

    item.status = 'approved';
    item.approvedAt = new Date().toISOString();
    item.adminNote = `Approved and dispatched to ${loc.whatsappChannel}.`;
    item.respondLink = `/respond?requestId=${item.id}`;
    item.whatsappMessage = whatsappMessage;
    item.whatsappShareUrl = whatsappShareUrl;

    const alert: LiveAlert = {
      id: `alert-${Date.now()}`,
      type: 'approved_broadcast',
      title: `Sent to ${loc.whatsappChannel}`,
      message: `Admin approved "${item.description.slice(0, 50)}" for ${areaLabel}. Shopkeepers can reply now!`,
      requestId: item.id,
      customerId: item.customerId,
      targetPage: 'respond',
      createdAt: new Date().toISOString(),
    };

    store.alerts.unshift(alert);
    store.alerts = store.alerts.slice(0, 30);
    saveStore(store);

    broadcastEvent('request:approved', { request: item, alert });
    res.json(item);
  });

  app.post('/api/requests/:id/reject', (req, res) => {
    const { id } = req.params;
    const reason = String(req.body?.reason ?? 'Request did not include clear item details.').trim();
    const item = store.requests.find((r) => r.id === id);
    if (!item) {
      res.status(404).json({ error: 'Request not found.' });
      return;
    }

    item.status = 'rejected';
    item.adminNote = reason;

    const alert: LiveAlert = {
      id: `alert-${Date.now()}`,
      type: 'rejected',
      title: 'Request Needs Changes',
      message: `Admin marked ${item.id} as not valid: ${reason}`,
      requestId: item.id,
      customerId: item.customerId,
      targetPage: 'customer',
      createdAt: new Date().toISOString(),
    };

    store.alerts.unshift(alert);
    store.alerts = store.alerts.slice(0, 30);
    saveStore(store);

    broadcastEvent('request:rejected', { request: item, alert });
    res.json(item);
  });

  app.post('/api/requests/:id/responses', (req, res) => {
    const { id } = req.params;
    const item = store.requests.find((r) => r.id === id);
    if (!item) {
      res.status(404).json({ error: 'Request not found.' });
      return;
    }

    const shopName = String(req.body?.shopName ?? '').trim();
    const shopPhone = String(req.body?.shopPhone ?? '').trim();
    const locationCode = normalizeLocationCode(String(req.body?.locationCode ?? ''));
    const hasItem = Boolean(req.body?.hasItem ?? true);
    const price = String(req.body?.price ?? '').trim();
    const readyTime = String(req.body?.readyTime ?? '').trim();
    const answerNote = String(req.body?.answerNote ?? '').trim();

    if (!shopName || !shopPhone || !locationCode || !price) {
      res.status(400).json({ error: 'Please enter shop name, phone number, area, and price.' });
      return;
    }

    const distanceKm = calculateDistanceKm(item.locationCode, locationCode);

    const response: ShopResponse = {
      id: `resp-${Date.now()}`,
      requestId: item.id,
      shopName,
      shopPhone,
      locationCode,
      hasItem,
      price,
      readyTime: readyTime || '30 mins',
      answerNote: answerNote || 'Available at our shop.',
      distanceKm,
      createdAt: new Date().toISOString(),
      accepted: false,
    };

    const alert: LiveAlert = {
      id: `alert-${Date.now()}`,
      type: 'new_response',
      title: `${shopName} Replied (${distanceKm.toFixed(1)} km)`,
      message: `${price} · Ready in ${response.readyTime}. Tap to view and accept.`,
      requestId: item.id,
      customerId: item.customerId,
      targetPage: 'customer',
      createdAt: new Date().toISOString(),
    };

    store.responses.unshift(response);
    store.alerts.unshift(alert);
    store.alerts = store.alerts.slice(0, 30);
    saveStore(store);

    broadcastEvent('response:added', { response, alert });
    res.status(201).json(response);
  });

  app.post('/api/requests/:id/accept/:responseId', (req, res) => {
    const { id, responseId } = req.params;
    const item = store.requests.find((r) => r.id === id);
    const chosen = store.responses.find((r) => r.id === responseId && r.requestId === id);

    if (!item || !chosen) {
      res.status(404).json({ error: 'Request or shopkeeper reply not found.' });
      return;
    }

    for (const r of store.responses) {
      if (r.requestId === id) {
        r.accepted = r.id === responseId;
      }
    }

    item.status = 'matched';
    item.acceptedResponseId = chosen.id;

    const alert: LiveAlert = {
      id: `alert-${Date.now()}`,
      type: 'deal_accepted',
      title: 'Customer Accepted Shop Offer',
      message: `${item.customerName} chose ${chosen.shopName}. Both sides can now call directly.`,
      requestId: item.id,
      customerId: item.customerId,
      targetPage: 'customer',
      createdAt: new Date().toISOString(),
    };

    store.alerts.unshift(alert);
    store.alerts = store.alerts.slice(0, 30);
    saveStore(store);

    broadcastEvent('response:accepted', { request: item, response: chosen, alert });
    res.json({ request: item, response: chosen });
  });

  app.all('*', (req, res) => {
    return handle(req, res);
  });

  const PORT = 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`EasyBazaar Next.js server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
