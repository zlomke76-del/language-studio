import {test} from 'node:test';
import assert from 'node:assert/strict';
import {weekend,startWeekend,takeChoice,canChoose,restoreWeekend} from '../public/weekend.js';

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
    assert.ok(depth<=5);
    const current=weekend[state.node];
    assert.ok(current);
    if (!current.choices.length) return;
    assert.ok(current.prompt.meaning.en && current.prompt.meaning.ru && current.prompt.meaning.tk);
    let available=0;
    for(const [index,option] of current.choices.entries()){
      assert.ok(option.line.meaning.en && option.line.meaning.ru && option.line.meaning.tk);
      if(canChoose(state,option)) continue;
      available++;
      walk(takeChoice(state,index),depth+1);
    }
    assert.ok(available>0,state.node);
  }
  walk(startWeekend('heads'));
  walk(startWeekend('tails'));
});
