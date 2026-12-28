/**
 * Keep counting past twelve o'clock. A step across zero shouldn't spin the whole dial.
 *
 * @param {number} from - Current notch, including completed turns.
 * @param {number} target - Collection index in manifest order.
 * @param {number} count - Notches per turn.
 * @returns {{ index: number, duration: number, easing: string }} Nearest notch, travel time in milliseconds and CSS timing function.
 */
export function dialTurn(from: number, target: number, count: number) {
  const forward = (((target - from) % count) + count) % count;
  const delta = forward < count / 2 ? forward : forward - count;
  const distance = Math.abs(delta);
  const index = from + delta;
  if (!distance) return { index, duration: 0, easing: "linear" };

  // On a long turn, let the first notches fly by. Catch the last eight one at a time.
  const clicks = Math.min(distance, 8);
  const lead = distance > clicks ? 120 : 0;
  const duration = lead + clicks * 80;
  const stops = ["0"];
  if (lead) stops.push(`${(distance - clicks) / distance} ${(100 * lead) / duration}%`);
  for (let i = 1; i <= clicks; i++) {
    const notch = distance - clicks + i;
    const end = lead + i * 80;
    stops.push(
      `${(notch + 0.055) / distance} ${(100 * (end - 20)) / duration}%`,
      `${notch / distance} ${(100 * end) / duration}%`,
    );
  }
  return { index, duration, easing: `linear(${stops.join(", ")})` };
}
