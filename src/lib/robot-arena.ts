export type ArenaState = { x: number; y: number; angle: number; pegX: number; pegY: number; carrying: boolean; delivered: boolean; status: string };
export const createArena = (): ArenaState => ({ x: 200, y: 150, angle: 0, pegX: 200, pegY: 90, carrying: false, delivered: false, status: 'Peg on field' });
export function gripperPoint(state: ArenaState) {
  const rad = state.angle * Math.PI / 180;
  return { x: state.x + Math.sin(rad) * 30, y: state.y - Math.cos(rad) * 30 };
}
export function stepArena(state: ArenaState, speed: number, turn: number, dt: number): ArenaState {
  const delta = Math.max(0, Math.min(dt, .05));
  const angle = state.angle + turn * 100 * delta;
  const rad = angle * Math.PI / 180;
  const next = { ...state, angle, x: Math.max(28, Math.min(372, state.x + Math.sin(rad) * speed * 85 * delta)), y: Math.max(38, Math.min(272, state.y - Math.cos(rad) * speed * 85 * delta)) };
  if (next.carrying) { const point = gripperPoint(next); next.pegX = point.x; next.pegY = point.y; }
  return next;
}
export function pickUpPeg(state: ArenaState, arm: number): ArenaState {
  if (state.carrying || state.delivered) return state;
  if (arm !== 65) return { ...state, status: 'Lower the arm to pick up' };
  const point = gripperPoint(state);
  if (Math.hypot(point.x - state.pegX, point.y - state.pegY) > 22) return { ...state, status: 'Peg out of reach' };
  return { ...state, pegX: point.x, pegY: point.y, carrying: true, status: 'Peg secured' };
}
export function releasePeg(state: ArenaState): ArenaState {
  if (!state.carrying) return state;
  const point = gripperPoint(state);
  const delivered = Math.hypot(point.x - 330, point.y - 60) <= 32;
  return { ...state, pegX: point.x, pegY: point.y, carrying: false, delivered, status: delivered ? 'Delivery complete' : 'Peg released on field' };
}