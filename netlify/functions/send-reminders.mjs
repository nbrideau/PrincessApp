// Scheduled every minute: push any reminder that is due, then delete it.
// Needs env vars VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY (see README).
import { getStore } from '@netlify/blobs';
import * as webpush from 'web-push';

const EARLY = 30e3;          // send up to 30 s before the due time (cron granularity is 1 min)
const STALE = 15 * 60e3;     // drop reminders more than 15 min overdue instead of sending late

export default async () => {
  const pub = Netlify.env.get('VAPID_PUBLIC_KEY'), priv = Netlify.env.get('VAPID_PRIVATE_KEY');
  if (!pub || !priv) { console.error('VAPID keys missing'); return; }
  webpush.setVapidDetails(Netlify.env.get('VAPID_SUBJECT') || 'https://princess-ferry-planner.netlify.app', pub, priv);

  const store = getStore('reminders'), now = Date.now();
  const { blobs } = await store.list();
  let sent = 0, dropped = 0;
  for (const { key } of blobs) {
    const r = await store.get(key, { type: 'json' });
    if (!r) { await store.delete(key); continue; }
    if (r.at > now + EARLY) continue;
    if (now - r.at > STALE) { dropped++; await store.delete(key); continue; }
    try {
      await webpush.sendNotification(r.sub, JSON.stringify({ title: r.title, body: r.body, tag: r.tag, url: '/' }), { TTL: 600, urgency: 'high' });
      sent++;
    } catch (e) {
      console.error('push failed', e.statusCode || '', e.body || e.message);
    }
    await store.delete(key);
  }
  if (sent || dropped) console.log(`reminders: sent ${sent}, dropped ${dropped}, pending ${blobs.length - sent - dropped}`);
};

export const config = { schedule: '* * * * *' };
