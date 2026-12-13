import {test} from 'node:test';
import assert from 'node:assert/strict';
import {weekend,startWeekend,takeChoice,canChoose,restoreWeekend,visibleChoice,summarizeWeekend,weekendWallet,HEADS_BUDGET} from '../public/weekend.js';

const play = (side,path) => path.reduce(takeChoice,startWeekend(side));

test('both sides can finish and choices cannot exceed the budget',()=>{
  const heads = play('heads',[0,0]);
  assert.equal(heads.cash,265);
  assert.match(canChoose(heads,weekend.stay.choices[2]),/budget/);
  assert.equal(takeChoice(heads,2),heads);
  const local = play('heads',[0,0,0,3,0]);
  assert.equal(local.node,'end-market');
  assert.equal(local.cash,140);
  const premium = play('tails',[0,0,2,1,3]);
  assert.equal(premium.node,'end-desert');
  assert.equal(premium.cash,null);
  assert.deepEqual(restoreWeekend({side:premium.side,path:premium.path}),premium);
});

test('the bus unlocks the baker and walking changes the navigation choices',()=>{
  const bus = play('heads',[1,0,0]);
  const walk = play('heads',[1,1,0]);
  assert.ok(bus.contacts.includes('baker'));
  assert.equal(canChoose(bus,weekend.dinner.choices[0]),'');
  assert.notEqual(canChoose(walk,weekend.dinner.choices[0]),'');
  const morning = takeChoice(walk,3);
  assert.match(canChoose(morning,weekend.morning.choices[1]),/Phone/);
  assert.equal(takeChoice(morning,2).node,'end-diriyah');
  const late = play('tails',[0,1,2,2]);
  assert.match(canChoose(late,weekend.morning.choices[3]),/closed/);
});

test('all available paths are bounded and offer an affordable completion',()=>{
  function walk(state,depth=0) {
    assert.ok(depth<=14);
    const current=weekend[state.node];
    assert.ok(current);
    if (!current.choices.length) return;
    assert.ok(current.prompt.meaning.en && current.prompt.meaning.ru && current.prompt.meaning.tk);
    let available=0;
    for(const [index,option] of current.choices.entries()){
      assert.ok(option.line.meaning.en && option.line.meaning.ru && option.line.meaning.tk);
      if(!visibleChoice(state,option) || canChoose(state,option)) continue;
      const next = takeChoice(state,index);
      if(next.cash!==null) assert.equal(next.receipts.reduce((sum,charge)=>sum+charge.cost,0),375-next.cash);
      available++;
      walk(next,depth+1);
    }
    assert.ok(available>0,state.node);
  }
  walk(startWeekend('heads'));
  walk(startWeekend('tails'));
});

test('host, hostel and card charges reconcile without charging a free stay',()=>{
  const host = play('heads',[0,0,4,0]);
  assert.equal(host.node,'couch');
  assert.equal(host.cash,265);
  assert.equal(host.receipts.length,1);
  const gift = takeChoice(host,0);
  assert.equal(gift.cash,249);
  assert.equal(gift.receipts.at(-1).label,'Dates for Noor');
  assert.ok(gift.contacts.includes('baker'));
  const lowBattery = play('heads',[1,1,4]);
  assert.match(canChoose(lowBattery,weekend.host.choices[0]),/battery/);
  const tea = play('heads',[1,1,4,1,0]);
  assert.equal(tea.cash,345);
  assert.equal(tea.receipts.at(-1).label,'Tea while waiting');
  const hostel = play('heads',[1,1,3,0]);
  assert.equal(hostel.cash,263);
  assert.deepEqual(hostel.receipts.map(charge=>charge.cost),[12,85,15]);
  assert.equal(hostel.receipts.at(-1).balance,263);
  const card = play('tails',[0,0,5,0]);
  assert.equal(card.cash,null);
  assert.equal(card.receipts.reduce((total,row)=>total+row.cost,0),18755);
  assert.deepEqual(card.receipts.map(charge=>charge.balance),[null,null,null]);
  assert.deepEqual(restoreWeekend({side:card.side,path:card.path}),card);
  assert.equal(weekend.stay.choices.filter(option=>option.effect.source && visibleChoice(card,option)).length,3);
});

test('real menu charges reconcile both budgets and group dinner can close the desert window',()=>{
  const heads = play('heads',[1,0,3,0]);
  const headDinner = takeChoice(heads,6);
  assert.equal(headDinner.cash,231);
  assert.equal(headDinner.receipts.at(-1).cost,24);
  assert.equal(headDinner.receipts.at(-1).label,'Al Romansiah · Chicken mandi');
  assert.equal(takeChoice(heads,8),heads);
  const tails = play('tails',[0,0,5,1]);
  const feast = takeChoice(tails,8);
  assert.equal(feast.receipts.at(-1).cost,1700);
  assert.equal(feast.receipts.reduce((sum,item)=>sum+item.cost,0),20310);
  assert.match(canChoose(feast,weekend.morning.choices[3]),/closed/);
  assert.equal(takeChoice(tails,7).receipts.at(-1).cost,265);
  assert.deepEqual(restoreWeekend({side:feast.side,path:feast.path}),feast);
});

test('activities continue old endpoints, charge for tea, and keep a phrase journal',()=>{
  const atMarket = play('heads',[1,0,0,0,0]);
  assert.equal(atMarket.node,'end-market');
  const before = atMarket.cash;
  const finished = [1,0,0,0,1].reduce(takeChoice,atMarket);
  assert.equal(finished.node,'farewell');
  assert.equal(finished.cash,before-33);
  assert.equal(finished.receipts.at(-1).cost,5);
  assert.ok(finished.visits.includes('A local recommendation'));
  assert.ok(finished.visits.includes('Souq Al Zal'));
  assert.equal(finished.phrases.length,finished.path.length);
  assert.deepEqual(restoreWeekend({side:finished.side,path:finished.path}),finished);
  const atDiriyah = play('tails',[0,0,5,1,3,1]);
  assert.equal(atDiriyah.node,'end-diriyah');
  const museum = [0,0,1,0].reduce(takeChoice,atDiriyah);
  assert.equal(museum.node,'farewell');
  assert.ok(museum.visits.includes('Arabian Horse Gallery'));
  assert.ok(museum.visits.includes('Saudi National Museum'));
});

test('unlimited excursions charge once and a missed flight window offers uncharged alternatives',()=>{
  const desk = play('tails',[0,0,5,1,3,4,0]);
  assert.equal(desk.node,'heli-desk');
  assert.equal(desk.receipts.some(entry=>entry.cost===3800),false);
  const flight=takeChoice(desk,0);
  assert.equal(flight.node,'heli-flight');
  assert.equal(flight.receipts.at(-1).cost,3800);
  assert.equal(takeChoice(flight,1).receipts.length,flight.receipts.length);
  const late=play('tails',[0,1,5,0,8,4,0]);
  assert.match(canChoose(late,weekend['heli-desk'].choices[0]),/window has closed/);
  assert.equal(takeChoice(late,0),late);
  const replanned=[1,0,0].reduce(takeChoice,late);
  assert.equal(replanned.node,'evening');
  assert.equal(replanned.receipts.at(-1).cost,1650);
  assert.equal(replanned.receipts.some(entry=>entry.cost===3800),false);
  const falcon=play('tails',[0,0,5,1,3,4,2]);
  assert.equal(falcon.node,'falcons');
  assert.equal(falcon.receipts.at(-1).cost,2400);
  assert.deepEqual(restoreWeekend({side:falcon.side,path:falcon.path}),falcon);
  const budget = play('heads',[0,0,0,3]);
  assert.equal(visibleChoice(budget,weekend.morning.choices[4]),false);
});

test('scrapbook scores lived experiences and illustrates only routes actually taken',()=>{
  const budget = play('heads',[1,0,0,0,0,1,1,0,0,1]);
  const big = play('tails',[1,0,5,1,6,4,0,0,0,1,0]);
  assert.equal(budget.node,'farewell');
  assert.equal(big.node,'farewell');
  const smallRecap=summarizeWeekend(budget), bigRecap=summarizeWeekend(big);
  assert.equal(smallRecap.score,5);
  assert.equal(bigRecap.score,5);
  assert.ok(smallRecap.postcards.some(postcard=>postcard.art==='market'));
  assert.ok(!smallRecap.postcards.some(postcard=>postcard.art==='helicopter'));
  assert.ok(bigRecap.postcards.some(postcard=>postcard.art==='helicopter'));
  assert.ok(bigRecap.postcards.some(postcard=>postcard.art==='museum'));
  const canceled = play('tails',[0,1,5,0,8,4,0,2,2]);
  const canceledRecap=summarizeWeekend(canceled);
  assert.ok(!canceledRecap.postcards.some(postcard=>['helicopter','tea-shop'].includes(postcard.art)));
  assert.deepEqual(summarizeWeekend(restoreWeekend({side:budget.side,path:budget.path})),smallRecap);
});

test('wallet previews a charge without mutating the trip, including an exact cash spend', () => {
  const initial = startWeekend('heads');
  assert.equal(weekendWallet(initial).remaining, HEADS_BUDGET);
  const trip = initial;
  const taxi = weekend[trip.node].choices[0];
  const exact = {...trip, cash: taxi.cost, receipts: []};
  assert.equal(weekendWallet(exact, 0).preview.remaining, 0);
  assert.equal(weekendWallet(exact, 0).preview.time, trip.time + taxi.minutes);
  assert.equal(exact.receipts.length, 0);
  assert.equal(weekendWallet({...exact, cash: taxi.cost - 1}, 0).preview, null);
  const after = weekendWallet(takeChoice(exact, 0));
  assert.equal(after.remaining, 0);
  assert.equal(after.last.cost, taxi.cost);
  assert.equal(after.charged, taxi.cost);
});

test('card previews reconcile with actual charges and free choices preserve the latest debit', () => {
  const trip = play('tails', [0]);
  const preview = weekendWallet(trip, 0).preview;
  const after = weekendWallet(takeChoice(trip, 0));
  assert.equal(preview.charged, after.charged);
  assert.equal(after.last.cost, after.charged);
  assert.equal(after.remaining, null);
  const free = play('heads', [0, 0]);
  const freeIndex = weekend[free.node].choices.findIndex(option => option.cost === 0 && visibleChoice(free, option) && !canChoose(free, option));
  assert.ok(freeIndex >= 0);
  assert.deepEqual(weekendWallet(takeChoice(free, freeIndex)), weekendWallet(free));
});
