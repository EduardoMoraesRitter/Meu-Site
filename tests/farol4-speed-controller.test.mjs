import test from 'node:test';import assert from 'node:assert/strict';
import {CONTROL,newControlState,decideSpeed} from '../public/farol4/speed-controller.mjs';

// Simulated phone, one receiver report every 3 s (as the app sends them).
// capacity: frames/s the receiver can follow. Above it, new blocks/s stay flat,
//           or fall with `overrun` (frames missed and torn between two codes).
// share:    part of the codes read in any case (colour, focus, glare). Slowing down does not change it.
// noise:    relative noise on each report, deterministic.
// screen:   frames/s the sender's screen really manages to show.
function run({capacity=99, share=1, overrun=false, noise=0, screen=99, start=12, seconds=240, stallAt=null, external=null}) {
  let state=newControlState(start), t=0, fpsLog=[], changes=[], seed=7;
  const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647*2-1;};
  for(let i=0;i<seconds/3;i++){
    t+=3000;
    const fps=external&&t/1000>=external.at&&!external.done?(external.done=true,external.fps):state.fps;
    const shown=Math.min(fps,screen);
    const followed=Math.min(shown,capacity);
    let fresh=followed*3*11/12*share;
    if(overrun&&shown>capacity)fresh*=capacity/shown;
    fresh*=1+noise*rand();
    const stalled=stallAt!==null&&t/1000>stallAt;
    const r=decideSpeed(state,{fresh:stalled?0:fresh,stalled,active:true,fps,shown},t*1);
    if(r.fps!==fps)changes.push({t:t/1000,from:fps,to:r.fps,reason:r.reason});
    state=r.state;fpsLog.push(state.fps);
  }
  return {state,fpsLog,changes};
}

test('a phone that keeps up at 12 stays at 12',()=>{
  const {state,changes}=run({});
  assert.equal(state.fps,12);assert.equal(changes.length,0);
});

test('a phone that loses 35% of the codes to colour or focus stays fast (was: fell to 2)',()=>{
  const {state,fpsLog}=run({share:.65});
  assert.equal(state.fps,12,`ended at ${state.fps}`);
  assert.ok(Math.min(...fpsLog)>=10,`went down to ${Math.min(...fpsLog)}`);
});

test('the same, with noisy reports, does not collapse',()=>{
  const {state,fpsLog}=run({share:.65,noise:.05,seconds:600});
  assert.ok(state.fps>=10,`ended at ${state.fps}`);
  assert.ok(Math.min(...fpsLog)>=8,`went down to ${Math.min(...fpsLog)}`);
});

test('starting low on a good phone, it climbs back to 12',()=>{
  const {state,changes}=run({start:3,seconds:180});
  assert.equal(state.fps,12,`ended at ${state.fps}; ${JSON.stringify(changes)}`);
});

test('starting low on a phone with poor reading, it still climbs',()=>{
  const {state}=run({start:3,share:.6,seconds:180});
  assert.equal(state.fps,12,`ended at ${state.fps}`);
});

test('a phone that reads 6 frames/s and loses data above that settles near 6',()=>{
  const {state,fpsLog}=run({capacity:6,overrun:true,seconds:600});
  assert.ok(state.fps>=5&&state.fps<=8,`ended at ${state.fps}`);
  const late=fpsLog.slice(-60);
  assert.ok(Math.max(...late)<=9&&Math.min(...late)>=4,`late range ${Math.min(...late)}–${Math.max(...late)}`);
});

test('a phone whose speed is flat above 6 does not drop below 6',()=>{
  const {fpsLog}=run({capacity:6,seconds:600});
  assert.ok(Math.min(...fpsLog)>=6,`went down to ${Math.min(...fpsLog)}`);
});

test('a phone at 6 frames/s, starting at 2, climbs to at least 6',()=>{
  const {state}=run({capacity:6,start:2,seconds:240});
  assert.ok(state.fps>=6,`ended at ${state.fps}`);
});

test('a screen that cannot show more frames is not pushed up',()=>{
  const {fpsLog}=run({screen:5,start:5,seconds:240});
  assert.ok(Math.max(...fpsLog)<=6,`went up to ${Math.max(...fpsLog)}`);
});

test('a stall never raises the rate',()=>{
  const {changes}=run({start:6,stallAt:20,seconds:120});
  assert.ok(changes.filter(c=>c.t>20).every(c=>c.to<=c.from),`changes: ${JSON.stringify(changes)}`);
});

test('inactive samples (paused, camera off, end of file) change nothing',()=>{
  const s=newControlState(8);
  const r=decideSpeed(s,{fresh:0,stalled:false,active:false,fps:8},100000);
  assert.equal(r.fps,8);assert.equal(r.reason,'inactive');
});

test('a change made outside the controller is respected for a while, then it climbs again',()=>{
  const {state,changes}=run({start:12,external:{at:30,fps:4},seconds:240});
  const after=changes.filter(c=>c.t>30);
  assert.ok(after.length===0||after[0].t-30>=CONTROL.HOLD_MS/1000,`first change after the manual one: ${JSON.stringify(after[0])}`);
  assert.equal(state.fps,12,`ended at ${state.fps}`);
});

test('never below the minimum',()=>{
  const {fpsLog}=run({capacity:1,overrun:true,start:4,seconds:300});
  assert.ok(Math.min(...fpsLog)>=CONTROL.MIN_FPS);
});
