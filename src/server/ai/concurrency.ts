export async function mapWithLimit<T, R>(
  items: T[],
  limit: number,
  task: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  let failed = false;

  async function worker() {
    while (!failed && cursor < items.length) {
      const index = cursor;

      cursor += 1;

      try {
        results[index] = await task(items[index], index);
      } catch (error) {
        failed = true;

        throw error;
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );

  return results;
}
