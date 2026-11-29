// /api/remind — save, cancel and describe leave-time reminders.
//   GET            -> { publicKey }            VAPID public key the browser subscribes with
//   POST {sub,at,title,body,tag} -> { id }     store a reminder to push at `at` (epoch ms)
//   DELETE ?id=    -> 204                      cancel a reminder
// Reminders live in the Netlify Blobs store "reminders"; send-reminders.mjs delivers them.
import { getStore } from '@netlify/blobs';

const MAX_AHEAD = 36 * 3600e3;   // reminders at most 36 h out
const MAX_STORED = 1000;          // simple abuse cap
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const str = (v, n) => typeof v === 'string' && v.length > 0 && v.length <= n;

export default async (req) => {
  const store = getStore('reminders');

  if (req.method === 'GET') {
    const publicKey = Netlify.env.get('VAPID_PUBLIC_KEY');
    return publicKey ? json({ publicKey }) : json({ error: 'Push is not configured on the server.' }, 503);
  }

  if (req.method === 'POST') {
    let b;
    try { b = await req.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
    const sub = b && b.sub, now = Date.now();
    if (!sub || !str(sub.endpoint, 1000) || !sub.endpoint.startsWith('https://') || !sub.keys || !str(sub.keys.p256dh, 200) || !str(sub.keys.auth, 100))
      return json({ error: 'Bad subscription' }, 400);
    if (typeof b.at !== 'number' || b.at < now - 60e3 || b.at > now + MAX_AHEAD) return json({ error: 'Bad time' }, 400);
    if (!str(b.title, 120) || !str(b.body, 300) || (b.tag != null && !str(b.tag, 80))) return json({ error: 'Bad text' }, 400);
    const { blobs } = await store.list();
    if (blobs.length >= MAX_STORED) return json({ error: 'Too many reminders right now. Try again later.' }, 429);
    const id = crypto.randomUUID();
    await store.setJSON(id, { sub: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } }, at: b.at, title: b.title, body: b.body, tag: b.tag || 'leave', created: now });
    return json({ id });
  }

  if (req.method === 'DELETE') {
    const id = new URL(req.url).searchParams.get('id') || '';
    if (!UUID.test(id)) return json({ error: 'Bad id' }, 400);
    await store.delete(id);
    return new Response(null, { status: 204 });
  }

  return json({ error: 'Method not allowed' }, 405);
};

export const config = { path: '/api/remind' };
