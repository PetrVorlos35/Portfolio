/** Ties Czech one-letter words to the next one, so no line ends with "v" or "a". Works through whole copy objects. */
export function nbsp<T>(x: T): T {
  if (typeof x === "string") return x.replace(/(?<=^|[\s„(])([ksvzouiaKSVZOUIA]) (?=\S)/g, "$1 ") as T;
  if (Array.isArray(x)) return x.map(nbsp) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, nbsp(v)])) as T;
  return x;
}
