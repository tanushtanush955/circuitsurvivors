import { describe, expect, it } from 'vitest';
import { createArena, pickUpPeg, releasePeg, stepArena } from '../lib/robot-arena';
describe('Robot arena', () => {
  it('picks up a nearby peg with the lowered arm', () => { const state = { ...createArena(), y: 120 }; expect(pickUpPeg(state, 65).carrying).toBe(true); });
  it('does not pick up a distant peg', () => { expect(pickUpPeg({ ...createArena(), x: 40 }, 65).carrying).toBe(false); });
  it('does not pick up with the raised arm', () => { expect(pickUpPeg({ ...createArena(), y: 120 }, 0).carrying).toBe(false); });
  it('carries the peg with the moving robot', () => { const state = pickUpPeg({ ...createArena(), y: 120 }, 65); const next = stepArena(state, 1, 0, .05); expect(next.pegY).toBe(85.75); expect(next.carrying).toBe(true); });
  it('releases a carried peg on the field', () => { const state = releasePeg(pickUpPeg({ ...createArena(), y: 120 }, 65)); expect(state.carrying).toBe(false); expect(state.pegY).toBe(90); expect(state.delivered).toBe(false); });
  it('completes delivery when released inside the target', () => { const next = releasePeg({ ...createArena(), x: 330, y: 90, carrying: true }); expect(next.delivered).toBe(true); expect(next.pegX).toBe(330); expect(next.pegY).toBe(60); });
});