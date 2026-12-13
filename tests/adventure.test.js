import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chooseAdventure,restoreAdventure,story} from '../public/adventure.js';

test('airport branches reach both destinations and the wrong bag can be corrected',()=>{
  const start=restoreAdventure(null);
  const taxi=chooseAdventure(start,0);
  const charging=chooseAdventure(start,1);
  assert.equal(taxi.node,'curb');
  assert.equal(charging.node,'charger');
  assert.notEqual(chooseAdventure(charging,0).result,chooseAdventure(charging,1).result);
  const bag=chooseAdventure(taxi,1);
  assert.equal(chooseAdventure(bag,1).node,'bag');
  const ride=chooseAdventure(bag,0);
  assert.equal(chooseAdventure(ride,0).mission,'cafe');
  assert.equal(chooseAdventure(ride,1).mission,'home');
  assert.deepEqual(restoreAdventure(JSON.parse(JSON.stringify(ride))),ride);
  assert.equal(restoreAdventure({node:'unknown'}).node,'arrivals');
  for(const scene of Object.values(story)) {
    for(const entry of [scene.prompt,...scene.choices.map(choice=>choice.line)]) {
      for(const lang of ['en','ru','tk']) assert.ok(entry.meaning[lang]);
    }
    for(const choice of scene.choices) assert.ok(choice.mission || Object.hasOwn(story,choice.next));
  }
});
