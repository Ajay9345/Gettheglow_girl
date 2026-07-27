export function fmtPrice(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export function fmtNum(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1).replace(/\.0$/, "") + "K+";
  return String(n);
}
