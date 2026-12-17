// Automatic frame-rate control, decided on the sender from the receiver's own measurements.
// Pure: no DOM, no timers, no storage. The app feeds it one sample per receiver report.
//
// The goal is the most new blocks per second, not a high read share. A phone that loses part
// of the codes to colour, focus or glare loses them at any speed, so slowing down does not help
// it. So the controller tries a step, measures new blocks/s again, and keeps the step only if
// it paid off. If not, it goes back and waits before trying again.

export const CONTROL = Object.freeze({
  MIN_FPS: 2,
  MAX_FPS: 12,
  STEP_UP: 1,
  STEP_DOWN: 2,
  SETTLE_MS: 5500,    // the receiver measures over 5 s: earlier samples still mix in the old rate
  SAMPLES: 2,         // settled samples averaged into one measurement
  MIN_GAIN: 0.05,     // a step is kept only if new blocks/s rose by at least 5%
  HOLD_MS: 30000,     // wait after a step that did not pay off (doubles on repeated failures)
  MAX_BACKOFF: 3,     // at most 2^3 = 8 × HOLD_MS between tries
  STRUGGLE_AT: 0.7,   // below this share of the codes shown, a lower rate is also worth a try
  SCREEN_SHORT: 0.85, // the screen shows less than this share of the asked rate: do not go up
});

const clamp = (fps) => Math.min(CONTROL.MAX_FPS, Math.max(CONTROL.MIN_FPS, Math.round(Number(fps) || CONTROL.MIN_FPS)));
const DATA_BLOCKS_PER_SECOND = (fps) => fps * 3 * 11 / 12; // 3 channels; 1 frame in 12 is metadata

export function newControlState(fps) {
  return { fps: clamp(fps), samples: [], lastChange: -Infinity, probe: null, holdUntil: 0, failures: 0, nextDir: 1 };
}

// sample: { fresh: new blocks/s on the receiver, stalled, active,
//           fps: rate the sender uses now, shown: frames/s its screen really showed }
// active=false (paused, camera off, end of file) means: measure nothing, change nothing.
export function decideSpeed(state, sample, now) {
  // A change made elsewhere (by hand, or by the stall rule) is respected for a while.
  if (sample && Number.isFinite(sample.fps) && Math.round(sample.fps) !== state.fps) {
    state = { ...state, fps: Math.round(sample.fps), samples: [], probe: null, lastChange: now, holdUntil: now + CONTROL.HOLD_MS };
  }
  if (!sample || !sample.active) {
    return { state: { ...state, samples: [], probe: null }, fps: state.fps, reason: 'inactive' };
  }
  // A stall is the recovery rule's job. A step up that ended in a stall did not pay off.
  if (sample.stalled) {
    const failedUp = state.probe && state.probe.dir > 0;
    return { state: { ...state, samples: [], probe: null, nextDir: failedUp ? -1 : state.nextDir,
                      holdUntil: failedUp ? now + hold(state.failures + 1) : state.holdUntil,
                      failures: failedUp ? state.failures + 1 : state.failures },
             fps: state.fps, reason: 'stalled' };
  }
  if (now - state.lastChange < CONTROL.SETTLE_MS) return { state, fps: state.fps, reason: 'settling' };

  const samples = [...state.samples, Math.max(0, Number(sample.fresh) || 0)];
  if (samples.length < CONTROL.SAMPLES) return { state: { ...state, samples }, fps: state.fps, reason: 'measuring' };
  const value = samples.reduce((a, b) => a + b, 0) / samples.length;
  const base = { ...state, samples: [] };

  const shown = Number.isFinite(sample.shown) && sample.shown > 0 ? sample.shown : state.fps;
  const screenShort = shown < state.fps * CONTROL.SCREEN_SHORT;
  const share = value / DATA_BLOCKS_PER_SECOND(Math.min(state.fps, shown));

  // Judge the step just taken.
  if (state.probe) {
    const { from, dir, before } = state.probe;
    const paid = before > 0 ? value >= before * (1 + CONTROL.MIN_GAIN) : value > 0;
    if (!paid) {
      const failures = state.failures + 1;
      return move({ ...base, probe: null, failures, nextDir: -dir, holdUntil: now + hold(failures) }, from, now, 'back');
    }
    const next = { ...base, probe: null, failures: 0, nextDir: dir };
    const target = dir > 0 ? state.fps + CONTROL.STEP_UP : Math.max(CONTROL.MIN_FPS, state.fps - CONTROL.STEP_DOWN);
    const canGo = dir > 0 ? state.fps < CONTROL.MAX_FPS && !screenShort : state.fps > CONTROL.MIN_FPS;
    if (canGo) return move({ ...next, probe: { from: state.fps, dir, before: value } }, target, now, dir > 0 ? 'up' : 'down');
    return { state: { ...next, holdUntil: now + CONTROL.HOLD_MS }, fps: state.fps, reason: 'kept' };
  }

  if (now < state.holdUntil) return { state: base, fps: state.fps, reason: 'hold' };

  // Time to try a step. Up first; down only when the receiver clearly misses codes.
  const wantUp = state.fps < CONTROL.MAX_FPS && !screenShort;
  const wantDown = state.fps > CONTROL.MIN_FPS && share < CONTROL.STRUGGLE_AT;
  const dir = wantUp && wantDown ? state.nextDir : wantUp ? 1 : wantDown ? -1 : 0;
  if (dir === 0) return { state: { ...base, holdUntil: now + CONTROL.HOLD_MS }, fps: state.fps, reason: screenShort ? 'screen' : 'hold' };
  const target = dir > 0 ? state.fps + CONTROL.STEP_UP : Math.max(CONTROL.MIN_FPS, state.fps - CONTROL.STEP_DOWN);
  return move({ ...base, probe: { from: state.fps, dir, before: value } }, target, now, dir > 0 ? 'up' : 'down');
}

function hold(failures) {
  return CONTROL.HOLD_MS * 2 ** Math.min(CONTROL.MAX_BACKOFF, Math.max(0, failures - 1));
}

function move(state, fps, now, reason) {
  return { state: { ...state, fps, samples: [], lastChange: now }, fps, reason };
}
