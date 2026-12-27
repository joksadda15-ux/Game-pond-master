// FILE PATH: /lib-micro.js  (put directly in the main page of repo: pondmaster-api (server repo), no folder)
'use strict';
// MICRO TASKS (sign up in an app etc.) and the screenshot proof of them and of the Event Pass "proof" tasks.
// The screenshot is NEVER saved in the database: it goes straight to the admin's Telegram chat with Approve / Reject
// buttons. The database only keeps a tiny status per player: mc = { taskId: { s: 'wait'|'ok'|'no', at, n } }.
//
// Saved in botSettings.cfg:  micro = [ { id, title, url, how, r: { t: 'gold'|'pond', a }, max, done, at } ]

const crypto = require('node:crypto');
const game = require('./lib-game');
const tg = require('./lib-tg');
const events = require('./lib-event');
const { mutate, payCommission, settings } = require('./lib-store');

const MAX_TASKS = 20;
const MAX_TRIES = 3; // screenshots one player can send for one task
const MAX_IMG = 450 * 1024;
const RESEND_MS = 48 * 3600 * 1000; // no answer from the admin for 2 days: the player may send again
const MAX_REWARD = 100000;

const ge = (code, msg) => new game.GameError(code, msg);
const rewardText = (r) => r.a + (r.t === 'pond' ? ' $POND' : ' Gold');

async function all(store) {
  const c = await store.getCfg();
  return Array.isArray(c.micro) ? c.micro : [];
}
const save = (store, list) => store.setCfg({ micro: list });

// admin message: title / link / reward ("500 gold") / how many users / instructions
function parse(text, now) {
  const L = String(text || '').split('\n').map((x) => x.trim()).filter(Boolean);
  if (L.length < 5) return { error: 'Send 5 lines: title, link, reward, how many users, what to do.' };
  const title = L[0].replace(/[<>]/g, '').slice(0, 60);
  if (!/^https:\/\/[^\s<>"']{4,300}$/i.test(L[1])) return { error: 'Line 2 (link) must start with https://' };
  const m = /^([\d,]+)\s*\$?\s*(gold|pond)$/i.exec(L[2]);
  const a = m ? Number(m[1].replace(/,/g, '')) : 0;
  if (!m || !(a >= 1 && a <= MAX_REWARD)) return { error: 'Line 3 (reward) must be like 500 gold or 200 pond' };
  const max = Number(L[3].replace(/,/g, ''));
  if (!(Number.isInteger(max) && max >= 1 && max <= 100000)) return { error: 'Line 4 (how many users) must be a whole number.' };
  const how = L.slice(4).join('\n').replace(/[<>]/g, '').slice(0, 500);
  return { task: { id: crypto.randomBytes(4).toString('hex'), title, url: L[1], how, r: { t: m[2].toLowerCase(), a }, max, done: 0, at: now } };
}

const stateOf = (x, now) => (!x ? null : x.s === 'wait' && now - x.at > RESEND_MS ? null : x.s);

// what one player sees: finished tasks vanish; full tasks vanish unless the player is already in them
function viewFor(list, user, now) {
  const mine = user.mc || {};
  const out = [];
  for (const t of list) {
    const x = mine[t.id];
    const s = stateOf(x, now);
    if (s === 'ok' || (t.done >= t.max && s !== 'wait')) continue;
    out.push({ id: t.id, title: t.title, url: t.url, how: t.how, r: t.r, s, tries: Math.max(0, MAX_TRIES - ((x && x.n) || 0)) });
  }
  return out;
}

function image(b64) {
  if (typeof b64 !== 'string' || b64.length > MAX_IMG * 1.4) throw ge('bad_request', 'The picture is too big');
  const buf = Buffer.from(b64.replace(/^data:image\/jpeg;base64,/, ''), 'base64');
  if (buf.length < 1000 || buf.length > MAX_IMG || buf[0] !== 0xff || buf[1] !== 0xd8) throw ge('bad_request', 'Send a screenshot (picture)');
  return buf;
}

// { id, img } for a micro task, or { ev: taskNumber, img } for the Event Pass task
async function submit(ctx, body) {
  const { store, cfg, uid, now, user } = ctx;
  if (user.locked) throw ge('locked', 'Your account is under review. Contact support.');
  if (!cfg.adminIds.length) throw ge('gone', 'This task is not available now');
  const buf = image(body.img);
  let key, title, how, reward, check, mark;
  if (body.ev !== undefined) {
    const { t, i } = await events.current(ctx, { i: body.ev });
    if (t.k !== 'proof') throw ge('bad_request', 'This task needs no screenshot');
    const month = events.monthOf(now);
    key = 'e' + month.replace('-', '') + '_' + i;
    title = '🏆 Event task #' + (i + 1) + ': ' + t.title;
    how = t.how || '';
    reward = events.rewardText(t.r);
    check = (d) => {
      const e = events.ensure(d, now);
      if (e.i !== i) throw ge('already', 'Already claimed');
      const p = e.p && e.p.i === i ? e.p : null;
      if (stateOf(p, now) === 'wait' || stateOf(p, now) === 'ok') throw ge('already', 'Your screenshot was already sent');
      if (p && p.n >= MAX_TRIES) throw ge('limit', 'No more tries for this task. You can skip it.');
      return p;
    };
    mark = (d) => { const p = check(d); events.ensure(d, now).p = { i, s: 'wait', at: now, n: ((p && p.n) || 0) + 1 }; };
  } else {
    const t = (await all(store)).find((x) => x.id === body.id);
    if (!t || t.done >= t.max) throw ge('gone', 'This task is finished');
    key = 'm' + t.id;
    title = '💼 ' + t.title;
    how = t.how;
    reward = rewardText(t.r);
    check = (d) => {
      const x = (d.mc || {})[t.id];
      if (stateOf(x, now) === 'wait' || stateOf(x, now) === 'ok') throw ge('already', 'Your screenshot was already sent');
      if (x && x.n >= MAX_TRIES) throw ge('limit', 'No more tries for this task');
      return x;
    };
    mark = (d) => { const x = check(d); d.mc = d.mc || {}; d.mc[t.id] = { s: 'wait', at: now, n: ((x && x.n) || 0) + 1 }; };
  }
  check(JSON.parse(JSON.stringify(user))); // refuse before anything is sent to the admin
  const caption = `📸 <b>Screenshot to check</b>\n\n👤 ${tg.esc(user.name)}${user.username ? ' @' + tg.esc(user.username) : ''} · <code>${uid}</code>\n📌 ${tg.esc(title)}\n🎁 ${tg.esc(reward)}\n📝 ${tg.esc(how).slice(0, 300)}`;
  const kb = { inline_keyboard: [[{ text: '✅ Approve', callback_data: `mc_ok:${uid}:${key}` }, { text: '❌ Reject', callback_data: `mc_no:${uid}:${key}` }]] };
  let sent = 0;
  for (const admin of cfg.adminIds) {
    const r = await tg.sendPhoto(admin, buf, caption, kb);
    if (r && r.ok) sent += 1;
  }
  if (!sent) throw ge('busy', 'Could not send the picture, try again in a minute');
  const r = await mutate(store, uid, (d) => { mark(d); return ''; }, now);
  return r.doc;
}

// the admin tapped Approve / Reject under a screenshot -> a short line for the admin
async function decide(store, cfg, uid, key, ok, now) {
  const tell = (text) => tg.send(uid, text).catch(() => {});
  if (!(await store.get(uid))) return '⚠️ This player no longer exists.';
  if (key[0] === 'e') {
    const [mm, i] = key.slice(1).split('_');
    let title = '';
    try {
      await mutate(store, uid, (d) => {
        const e = events.ensure(d, now);
        if (e.m.replace('-', '') !== mm || e.i !== Number(i) || !e.p || e.p.i !== Number(i) || e.p.s !== 'wait') throw ge('old', 'old');
        e.p.s = ok ? 'ok' : 'no';
        return '';
      }, now);
    } catch (e) {
      if (e.code === 'old') return '⚠️ Already answered, skipped or from an old month.';
      throw e;
    }
    await tell(ok ? '✅ Your screenshot was approved! Open the Event Pass and tap <b>Claim</b>.' : '❌ Your event screenshot was not accepted. Please check the instructions and send it again, or skip the task.' + title);
    return ok ? '✅ Approved. The player can claim now.' : '❌ Rejected.';
  }
  const id = key.slice(1);
  const list = await all(store);
  const t = list.find((x) => x.id === id);
  if (!t) return '⚠️ This micro task was deleted.';
  let doc;
  try {
    doc = (await mutate(store, uid, (d) => {
      const x = (d.mc || {})[id];
      if (!x || x.s !== 'wait') throw ge('old', 'old');
      x.s = ok ? 'ok' : 'no';
      if (ok) { game.eventReward(d, t.r, now); events.bump(d, 'micro', 1, now); }
      return '';
    }, now)).doc;
  } catch (e) {
    if (e.code === 'old') return '⚠️ Already answered.';
    throw e;
  }
  if (!ok) {
    await tell(`❌ Your screenshot for <b>${tg.esc(t.title)}</b> was not accepted. Please do all the steps and send it again.`);
    return '❌ Rejected.';
  }
  t.done += 1;
  await save(store, list);
  if (t.r.t === 'gold' && doc.ref) await payCommission(store, uid, doc.ref, t.r.a, now, (await settings(store, cfg)).bonus).catch(() => {});
  await tell(`✅ <b>${tg.esc(t.title)}</b> approved!\n🎁 You received <b>${rewardText(t.r)}</b>.`);
  return `✅ Approved, ${rewardText(t.r)} paid. (${t.done}/${t.max})`;
}

module.exports = { MAX_TASKS, MAX_TRIES, all, save, parse, viewFor, submit, decide, rewardText };
