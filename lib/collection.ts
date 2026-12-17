/** Detail pages wrap from the last published item to the first. */
export function findWithNext<T extends { slug: string }>(items: readonly T[], slug: string) {
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) return undefined;

  return { current: items[index], next: items[(index + 1) % items.length] };
}
