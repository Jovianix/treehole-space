const categoryMarkerClasses = [
  'bg-amber-500',
  'bg-teal-500',
  'bg-sky-500',
  'bg-rose-400',
  'bg-indigo-400',
] as const;

const categoryBadgeClasses = [
  'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  'bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300',
  'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300',
  'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300',
] as const;

function categoryHash(categoryId: string): number {
  let hash = 0;
  for (const character of categoryId) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return hash % categoryMarkerClasses.length;
}

export function categoryMarkerClass(categoryId: string): string {
  return categoryMarkerClasses[categoryHash(categoryId)];
}

/** Low-saturation board pills: readable in both themes without shouting. */
export function categoryBadgeClass(categoryId: string): string {
  return categoryBadgeClasses[categoryHash(categoryId)];
}
