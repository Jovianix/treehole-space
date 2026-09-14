const categoryMarkerClasses = [
  'bg-yellow-400',
  'bg-violet-500',
  'bg-fuchsia-500',
  'bg-cyan-400',
  'bg-orange-400',
] as const;

export function categoryMarkerClass(categoryId: string): string {
  let hash = 0;
  for (const character of categoryId) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return categoryMarkerClasses[hash % categoryMarkerClasses.length];
}
