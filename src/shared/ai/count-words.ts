export function countWords(value: string) {
  return value.match(/\S+/gu)?.length ?? 0;
}
