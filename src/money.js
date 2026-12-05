export function split(total, parts) {
  const share = Math.round((total / parts) * 100) / 100;
  return Array(parts).fill(share);
}
