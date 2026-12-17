'use strict';
// Run:  node test-game.js
const assert = require('node:assert');
const game = require('./lib-game');
const { MemStore, mutate, loginPlayer } = require('./lib-store');
(async () => {
  const store = new MemStore();
  const T = 1700000000000;
  const act = (n, p, now) => mutate(store, 1, (d) => game.ACTIONS[n](d, p, now), now);
  const err = async (f) => { try { await f(); } catch (e) { return e.code; } return null; };
  const doc = await loginPlayer(store, { id: 1, name: 'A', username: 'a' }, null, T);
  assert.equal(doc.fishes.length, 1);
  // fish rules
  doc.coins; await mutate(store, 1, (d) => { d.coins = 200000; }, T);
  await act('buy', { id: 'tang' }, T); await act('buy', { id: 'tang' }, T);
  assert.equal(await err(() => act('buy', { id: 'tang' }, T)), 'limit');
  assert.equal(await err(() => act('buy', { id: 'nope' }, T)), 'bad_request');
  // feed shop + daily limit
  await act('buyfeed', { id: 'diamond', qty: 5 }, T);
  assert.equal(await err(() => act('buyfeed', { id: 'diamond', qty: 1 }, T)), 'limit');
  await act('buyfeed', { id: 'diamond', qty: 1 }, T + 86400000); // next day ok
  // feeding
  game.rng.next = () => 1;
  let r = await act('feedfish', { fish: 0, id: 'normal' }, T);
  assert.equal(r.doc.fishes[0].rw, 10);
  assert.equal(await err(() => act('feedfish', { fish: 0, id: 'normal' }, T + 60000)), 'not_hungry');
  assert.equal(await err(() => act('collect', {}, T + 5000)), 'nothing');
  r = await act('collect', {}, T + 10000);
  assert.equal(r.doc.pnd, 10);
  // unhappy fish gets low roll
  game.rng.next = () => 0;
  r = await act('feedfish', { fish: 1, id: 'diamond' }, T + 86400000 + 4 * 3600000);
  assert.equal(r.doc.fishes[1].rw, 180);
  // ads
  assert.equal(await err(() => act('adview', { id: 'platinum' }, T)), 'no_ad');
  await act('adstart', { id: 'platinum' }, T); 
  assert.equal(await err(() => act('adview', { id: 'platinum' }, T + 1000)), 'ad_fast');
  await act('adstart', { id: 'platinum' }, T); await act('adview', { id: 'platinum' }, T + 9000);
  await act('adstart', { id: 'platinum' }, T + 10000); r = await act('adview', { id: 'platinum' }, T + 20000);
  assert.equal(r.doc.feed.platinum, 1);
  assert.equal(await err(() => act('adstart', { id: 'legend' }, T)), 'bad_request');
  // withdraw
  await mutate(store, 1, (d) => { d.pnd = 5000; }, T);
  const addr = 'E'.repeat(48);
  assert.equal(await err(() => act('withdraw', { amount: 1999, address: addr }, T)), 'bad_request');
  assert.equal(await err(() => act('withdraw', { amount: 2000, address: 'bad' }, T)), 'bad_address');
  r = await act('withdraw', { amount: 2000, address: addr }, T);
  assert.equal(r.doc.pnd, 3000); assert.equal(r.doc.wd[0].ton, 0.02);
  // old player migration
  await store.insert({ _id: 9, ver: 1, name: 'o', username: '', coins: 5, inv: { clown: 5, koi: 1 }, pond: ['clown'], last: 1, done: {}, fed: 0, friends: 0, streak: 0, lastDay: '', log: [] });
  const old = await mutate(store, 9, () => '', T);
  assert.equal(old.doc.fishes.length, 3);
  // referral
  await loginPlayer(store, { id: 2, name: 'B', username: '' }, '1', T);
  assert.equal((await store.get(1)).friends, 1);
  console.log('all tests passed');
})().catch((e) => { console.error(e); process.exit(1); });
