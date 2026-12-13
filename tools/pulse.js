// The line across the home page is the handle sent as a serial signal (UART, 8 data bits,
// no parity, 1 stop bit, least significant bit first), as a logic analyser would draw it.
export const BITS_PER_CHAR = 10;
export const IDLE_BITS = 2;

export function bitsFor(text) {
  const out = Array(IDLE_BITS).fill(1);
  for (const ch of text) {
    const byte = ch.charCodeAt(0) & 0xff;
    out.push(0); // start bit
    for (let i = 0; i < 8; i++) out.push((byte >> i) & 1);
    out.push(1); // stop bit
  }
  out.push(...Array(IDLE_BITS).fill(1));
  return out;
}

// Returns { d, width, height } for an SVG viewBox. High level is the top of the box.
export function pulsePath(text, unit = 10, hi = 4, lo = 20) {
  const bits = bitsFor(text);
  let d = `M0 ${bits[0] ? hi : lo}`;
  let prev = bits[0];
  bits.forEach((b, i) => {
    const x = i * unit;
    if (b !== prev) d += `V${b ? hi : lo}`;
    d += `H${x + unit}`;
    prev = b;
  });
  return { d, width: bits.length * unit, height: 24, bits: bits.length };
}

// 404: the same line with nothing on it.
export const flatPath = (width = 700) => ({ d: `M0 4H${width}`, width, height: 24 });
