export function firstLine(caption: string, maxLen: number): string {
  if (!caption) return "";
  let line = caption.split("\n")[0];
  if (line.length > maxLen) line = line.slice(0, maxLen).trim() + "…";
  return line;
}
